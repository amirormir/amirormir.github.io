"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CADRAGES, creerRendu, type Mode, type Rendu } from "@/lib/chrome";
import { SECOUSSE } from "./HangTag";

/** Angle de repos : de trois quarts, la grande boîte à lumière dans la face. */
const REPOS = 0.3;

/** Taille des images rendues d'avance (public/chrome), au repos. */
const AFFICHES = {
  breloque: [288, 192],
  signature: [760, 760],
} as const;

/**
 * Le ressort de torsion de chaque pendentif (radians, secondes) : accrochée,
 * la breloque se pose en 4,5 s ; la signature fait 90 % de son tour en 1,5 s,
 * revient à 2° près en 3,5 s et s'arrête à 4,3 s.
 */
const PHYSIQUE = {
  breloque: { raideur: 6, amorti: 2.4, inclinaison: 0.06 },
  signature: { raideur: 4, amorti: 3.2, inclinaison: 0.08 },
} as const;

/**
 * Torsion de la breloque (rad/s) par u/s de balancement donné au pied de
 * l'étiquette : l'accroche (7,4 u/s) la tord d'une cinquantaine de degrés.
 */
const ENTRAINEMENT = 0.62;

/**
 * Une poussée reçue pendant que le shader compile attend le relais, mais
 * s'use : constante de temps en secondes (elle perd la moitié en 1 s).
 */
const USURE = 1.5;

/**
 * Pendentif — le monogramme « IA » en chrome (voir lib/chrome).
 *
 *  • breloque : sa bélière est refermée sur le cordon de l'étiquette ; chaque
 *    poussée sur l'étiquette tord le cordon, la breloque tourne autour de sa
 *    bélière puis se détord.
 *  • signature : au contact, elle fait un tour la première fois qu'on la voit,
 *    puis se pose ; le défilement et le pointeur la font tressaillir.
 *  • Le métal est là dès le premier affichage : l'image rendue d'avance, au
 *    repos. Le shader se compile sans bloquer la page (la breloque dès
 *    l'arrivée, la signature à un écran de distance) ; le canvas prend alors
 *    le relais dans la même image, au repos, et le mouvement commence.
 *  • Rien ne bouge hors de l'écran, et le calcul s'arrête au repos.
 *  • prefers-reduced-motion, ou sans WebGL 2 : l'image reste, sans shader.
 */
export default function Pendentif({
  mode,
  className,
}: {
  mode: Mode;
  className?: string;
}) {
  const cadre = useRef<HTMLDivElement>(null);
  const toile = useRef<HTMLCanvasElement>(null);
  const [largeur, hauteur] = AFFICHES[mode];

  useEffect(() => {
    const boite = cadre.current;
    const canvas = toile.current;
    if (!boite || !canvas) return;
    // Sans mouvement, l'image rendue d'avance suffit : pas de shader.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { raideur, amorti, inclinaison } = PHYSIQUE[mode];

    // Le ressort ramène l'angle vers la cible : de trois quarts, à un tour près.
    let cible = REPOS;
    let angle = REPOS;
    let vitesse = 0;
    let vu = false;
    let visible = false;
    let part = 0;
    let raf = 0;
    let dernier = -1;
    // Si l'appareil peine pendant le mouvement (des images nettement plus
    // lentes que l'écran ne le permet), on calcule moins de pixels. L'écran
    // peut battre lui-même à 30 Hz (économie d'énergie) : on compare donc à
    // l'intervalle le plus court vu. Au repos, l'image est toujours nette.
    let qualite = 1;
    let moyenne = 0;
    let cadence = Infinity;
    // Le rendu arrive quand le shader est compilé ; d'ici là, l'image tient la
    // place et les poussées attendent.
    let rendu: Rendu | null = null;
    let reserve = 0;
    let reserveT = 0;
    // Au contact, le premier regard lui fera faire un tour.
    let tour = mode === "signature";
    let annule = false;

    const dessiner = (q: number) => rendu?.dessiner(angle, inclinaison, q);

    const pas = (t: number) => {
      // La première image ne fait que prendre l'heure : son intervalle ne dit rien.
      if (dernier < 0) {
        dernier = t;
        raf = requestAnimationFrame(pas);
        return;
      }
      const ecart = t - dernier;
      const dt = Math.max(0, Math.min(0.032, ecart / 1000));
      dernier = t;
      if (ecart > 4 && ecart < 250) {
        cadence = Math.min(cadence, ecart);
        moyenne = moyenne ? moyenne + (ecart - moyenne) * 0.1 : ecart;
        if (moyenne > Math.max(24, cadence * 1.5) && qualite > 0.5) {
          qualite = Math.max(0.5, qualite * 0.75);
          moyenne = cadence;
        }
      }

      vitesse += (-raideur * (angle - cible) - amorti * vitesse) * dt;
      angle += vitesse * dt;
      if (Math.abs(vitesse) < 0.02 && Math.abs(angle - cible) < 0.005) {
        angle = cible;
        vitesse = 0;
        dessiner(1);
        raf = 0;
        return;
      }
      dessiner(qualite);
      raf = requestAnimationFrame(pas);
    };

    const lancer = () => {
      if (raf || !visible || !rendu) return;
      dernier = -1;
      raf = requestAnimationFrame(pas);
    };

    // Le tour d'arrivée, une seule fois : au relais si elle est déjà en vue,
    // sinon quand elle l'est à 35 %.
    const arriver = () => {
      if (!tour || !rendu || !visible || part < 0.35) return;
      tour = false;
      cible += 2 * Math.PI;
      lancer();
    };

    // Avant le premier rapport de l'observateur, les poussées comptent (celle
    // de l'étiquette qu'on accroche) ; ensuite, hors de l'écran, rien.
    const pousser = (v: number) => {
      if (vu && !visible) return;
      if (!rendu) {
        const t = performance.now();
        reserve = reserve * Math.exp(-(t - reserveT) / 1000 / USURE) + v;
        reserveT = t;
        return;
      }
      vitesse += v;
      lancer();
    };

    let prepare = false;
    const preparer = () => {
      if (prepare) return;
      prepare = true;
      creerRendu(canvas, CADRAGES[mode]).then((r) => {
        if (annule) {
          r?.liberer();
          return;
        }
        // Sans WebGL 2, l'image reste.
        if (!r) return;
        rendu = r;
        // Le relais : le canvas dessine le repos et remplace l'image dans la
        // même image (voir globals.css), puis le mouvement commence.
        dessiner(1);
        boite.dataset.vivant = "";
        const garde = reserve * Math.exp(-(performance.now() - reserveT) / 1000 / USURE);
        reserve = 0;
        if (garde) pousser(garde);
        arriver();
      });
    };

    const vue = new IntersectionObserver(
      ([entree]) => {
        vu = true;
        visible = entree.isIntersecting;
        part = entree.intersectionRatio;
        if (!visible) {
          // Hors de l'écran, elle se pose d'un coup : personne ne la voit.
          cancelAnimationFrame(raf);
          raf = 0;
          angle = cible;
          vitesse = 0;
          reserve = 0;
          return;
        }
        if (vitesse || angle !== cible) lancer();
        else dessiner(1);
        arriver();
      },
      { threshold: [0, 0.35] }
    );
    vue.observe(boite);

    // La breloque est à l'écran dès l'arrivée ; la signature se prépare à
    // un écran de distance.
    let approche: IntersectionObserver | null = null;
    if (mode === "signature") {
      approche = new IntersectionObserver(
        ([entree]) => {
          if (!entree.isIntersecting) return;
          approche?.disconnect();
          preparer();
        },
        { rootMargin: "100% 0px" }
      );
      approche.observe(boite);
    } else {
      preparer();
    }

    const redessiner = () => {
      if (!raf && visible) dessiner(1);
    };
    window.addEventListener("resize", redessiner);

    const fins: (() => void)[] = [];
    const ecouter = <K extends keyof WindowEventMap>(
      type: K,
      action: (e: WindowEventMap[K]) => void
    ) => {
      window.addEventListener(type, action, { passive: true });
      fins.push(() => window.removeEventListener(type, action));
    };

    if (mode === "breloque") {
      const secousse = (e: Event) =>
        pousser((e as CustomEvent<number>).detail * ENTRAINEMENT);
      window.addEventListener(SECOUSSE, secousse);
      fins.push(() => window.removeEventListener(SECOUSSE, secousse));
    } else {
      let y = window.scrollY;
      ecouter("scroll", () => {
        const dy = window.scrollY - y;
        y = window.scrollY;
        if (visible && Math.abs(dy) > 1) {
          pousser(Math.max(-0.8, Math.min(0.8, dy * 0.004)));
        }
      });

      let px = 0;
      let pt = 0;
      ecouter("pointermove", (e) => {
        const t = performance.now();
        const dt = t - pt;
        const vx = pt && dt > 0 && dt < 100 ? ((e.clientX - px) / dt) * 1000 : 0;
        px = e.clientX;
        pt = t;
        if (!vx || !visible) return;
        const r = boite.getBoundingClientRect();
        const dedans =
          e.clientX > r.left &&
          e.clientX < r.right &&
          e.clientY > r.top &&
          e.clientY < r.bottom;
        if (dedans) pousser(Math.max(-2, Math.min(2, vx * 0.0015)));
      });
    }

    return () => {
      annule = true;
      cancelAnimationFrame(raf);
      vue.disconnect();
      approche?.disconnect();
      window.removeEventListener("resize", redessiner);
      fins.forEach((fin) => fin());
      rendu?.liberer();
      // Remonté (React en développement), il repart de l'image.
      delete boite.dataset.vivant;
    };
  }, [mode]);

  return (
    <div
      ref={cadre}
      className={className ? `pendentif ${className}` : "pendentif"}
      aria-hidden="true"
    >
      <Image
        src={`/chrome/pendentif-${mode}.webp`}
        alt=""
        width={largeur}
        height={hauteur}
        loading="eager"
      />
      <canvas ref={toile} />
    </div>
  );
}
