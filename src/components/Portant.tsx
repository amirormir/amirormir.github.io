"use client";

import { useEffect, useRef } from "react";
import type { Content, Project } from "@/data/content";
import { insecable } from "@/lib/typo";

/**
 * Comment les pièces pendent, selon la largeur (globals.css, .portant) :
 *  • le portant, dès 1280px : chaque pièce pend de la barre par sa ficelle
 *    et tourne autour de son accroche ; un cordon la relie à sa voisine,
 *    d'œillet en œillet, en passant derrière les cartons ;
 *  • la chaîne, en dessous : les pièces sont enfilées sur un même cordon qui
 *    descend de la barre, et chacune tourne autour de son œillet.
 * Pour chacun : pulsation (rad/s ; 1,4 s puis 1 s par aller-retour),
 * amortissement, couplage d'une pièce à ses voisines par les cordons
 * (rad/s²), élan de l'arrivée et amplitude maximale (rad).
 */
const REGLAGES = {
  portant: { pulsation: 4.49, amorti: 0.24, couplage: 2, elan: 0.045, borne: 0.07 },
  chaine: { pulsation: 6.28, amorti: 0.2, couplage: 0, elan: 0.052, borne: 0.087 },
} as const;
/** Flèche du cordon entre deux œillets, au repos (px) : sa longueur s'en déduit. */
const FLECHE = 36;
/** Le pointeur qui frôle une pièce l'entraîne : part de l'écart de vitesse rattrapée par seconde. */
const FROTTEMENT = 0.2;
/** À l'arrivée, les pièces partent l'une après l'autre (ms). */
const DECALAGE = 140;

type Point = { x: number; y: number };

/** Le lien réel entre deux pièces voisines du portant, s'il existe. */
function lienEntre(a: Project, b: Project) {
  if (a.connection?.to === b.id) return a.connection;
  if (b.connection?.to === a.id) return b.connection;
  return undefined;
}

/**
 * Portant — les pièces pendues, et les cordons qui les tiennent ensemble :
 * chacun porte l'interface réelle entre deux pièces (route, base partagée…).
 *
 *  • Les pièces se balancent un peu quand le portant arrive à l'écran, et
 *    quand le pointeur les frôle (il les entraîne sans aller plus vite que
 *    lui) ; au portant, les cordons suivent, se tendent ou se relâchent, et
 *    une pièce qui bouge entraîne un peu ses voisines.
 *  • prefers-reduced-motion : elles pendent, immobiles, cordons tendus.
 */
export default function Portant({
  chaine,
  work,
}: {
  chaine: Project[];
  work: Content["work"];
}) {
  const figure = useRef<HTMLElement>(null);

  useEffect(() => {
    const fig = figure.current;
    if (!fig) return;
    const pendus = [...fig.querySelectorAll<HTMLElement>(".mini-pendu")];
    const tags = pendus.map((p) => p.querySelector<HTMLElement>(".mini-tag")!);
    const oeillets = tags.map((t) => t.querySelector<HTMLElement>(".oeillet")!);
    // Le cordon i relie la pièce i à la suivante, s'il porte une interface.
    const traits = [...fig.querySelectorAll<SVGPathElement>(".portant-cordons path")];
    const noeuds = pendus
      .slice(0, -1)
      .map((p) => p.parentElement?.querySelector<HTMLElement>(".lien-via") ?? null);
    const large = matchMedia("(min-width: 1280px)");
    const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // L'angle de chaque pièce (vers la droite, rad) et sa vitesse.
    const angle = pendus.map(() => 0);
    const vitesse = pendus.map(() => 0);
    let geo: {
      reglage: (typeof REGLAGES)[keyof typeof REGLAGES];
      /** Ce qui tourne : le pendule entier au portant, le carton seul à la chaîne. */
      tournent: HTMLElement[];
      pivots: Point[];
      /** Du pivot à l'œillet (px). */
      bras: number[];
      cordons: ({ longueur: number; ancre: Point } | null)[];
    } | null = null;
    let raf = 0;
    let dernier = 0;
    const f = (v: number) => v.toFixed(2);

    // Position dans la figure, sans les transformations.
    const dans = (el: HTMLElement): Point => {
      let x = 0;
      let y = 0;
      for (let e: HTMLElement | null = el; e && e !== fig; e = e.offsetParent as HTMLElement | null) {
        x += e.offsetLeft;
        y += e.offsetTop;
      }
      return { x, y };
    };

    const mesurer = () => {
      const grand = large.matches;
      const tournent = grand ? pendus : tags;
      if (geo && geo.tournent !== tournent) {
        geo.tournent.forEach((el) => (el.style.transform = ""));
        angle.fill(0);
        vitesse.fill(0);
      }
      const oeils = oeillets.map((o) => {
        const p = dans(o);
        return { x: p.x + o.offsetWidth / 2, y: p.y + o.offsetHeight / 2 };
      });
      const pivots = tournent.map((el) => {
        const p = dans(el);
        const [ox, oy] = getComputedStyle(el).transformOrigin.split(" ").map(parseFloat);
        return { x: p.x + ox, y: p.y + oy };
      });
      const cordons = noeuds.map((noeud, i) => {
        if (!grand || !noeud) return null;
        const portee = Math.hypot(oeils[i + 1].x - oeils[i].x, oeils[i + 1].y - oeils[i].y);
        // Le nœud est centré sur son point d'ancrage (translate -50 %).
        return { longueur: portee + (8 * FLECHE * FLECHE) / (3 * portee), ancre: dans(noeud) };
      });
      cordons.forEach((c, i) => {
        if (c) return;
        traits[i]?.removeAttribute("d");
        if (noeuds[i]) noeuds[i].style.transform = "";
      });
      geo = {
        reglage: grand ? REGLAGES.portant : REGLAGES.chaine,
        tournent,
        pivots,
        bras: pivots.map((p, i) => oeils[i].y - p.y),
        cordons,
      };
    };

    const oeil = (i: number): Point => {
      const { pivots, bras } = geo!;
      return {
        x: pivots[i].x + bras[i] * Math.sin(angle[i]),
        y: pivots[i].y + bras[i] * Math.cos(angle[i]),
      };
    };

    const poser = () => {
      if (!geo) return;
      geo.tournent.forEach((el, i) => {
        el.style.transform = angle[i] ? `rotate(${(-angle[i]).toFixed(5)}rad)` : "";
      });
      // Un cordon de longueur fixe, en parabole : plus les œillets
      // s'écartent, moins il pend. L'interface reste au plus bas.
      geo.cordons.forEach((c, i) => {
        if (!c) return;
        const a = oeil(i);
        const b = oeil(i + 1);
        const portee = Math.hypot(b.x - a.x, b.y - a.y);
        const fleche = Math.sqrt(Math.max(0, (3 * portee * (c.longueur - portee)) / 8));
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        traits[i].setAttribute("d", `M${f(a.x)} ${f(a.y)}Q${f(mx)} ${f(my + 2 * fleche)} ${f(b.x)} ${f(b.y)}`);
        noeuds[i]!.style.transform = `translate(${f(mx - c.ancre.x)}px, ${f(my + fleche - c.ancre.y)}px)`;
      });
    };

    const pas = (t: number) => {
      const { pulsation: w, amorti, couplage } = geo!.reglage;
      const cordons = geo!.cordons;
      // Jamais de pas négatif (une image restée en attente pendant une longue
      // tâche), et des pas de 8 ms au plus.
      const dt = Math.max(0, Math.min(0.032, (t - dernier) / 1000));
      dernier = t;
      const n = Math.ceil(dt / 0.008);
      for (let k = 0; k < n; k++) {
        const avant = [...angle];
        avant.forEach((a, i) => {
          let acc = -w * w * a - 2 * amorti * w * vitesse[i];
          if (cordons[i - 1]) acc += couplage * (avant[i - 1] - a);
          if (cordons[i]) acc += couplage * (avant[i + 1] - a);
          vitesse[i] += acc * (dt / n);
          angle[i] += vitesse[i] * (dt / n);
        });
      }
      if (angle.every((a, i) => Math.hypot(a, vitesse[i] / w) < 2e-4)) {
        angle.fill(0);
        vitesse.fill(0);
        raf = 0;
        poser();
        return;
      }
      poser();
      raf = requestAnimationFrame(pas);
    };

    const lancer = () => {
      if (raf) return;
      dernier = performance.now();
      raf = requestAnimationFrame(pas);
    };

    // Une poussée (rad/s) sur la pièce i ; elle ne dépasse jamais sa borne.
    const pousser = (i: number, coup: number) => {
      if (!geo) return;
      const { pulsation: w, borne } = geo.reglage;
      vitesse[i] += coup;
      if (angle[i] ** 2 + (vitesse[i] / w) ** 2 > borne * borne) {
        vitesse[i] = Math.sign(vitesse[i]) * w * Math.sqrt(Math.max(0, borne * borne - angle[i] ** 2));
      }
      lancer();
    };

    let image = 0;
    let fini = false;
    const remesurer = () => {
      if (fini) return;
      cancelAnimationFrame(image);
      image = requestAnimationFrame(() => {
        mesurer();
        poser();
      });
    };
    mesurer();
    poser();
    const suivi = new ResizeObserver(remesurer);
    suivi.observe(fig);
    large.addEventListener("change", remesurer);
    document.fonts?.ready.then(remesurer);

    const minuteurs: number[] = [];
    let proche = false;
    let arrivee: IntersectionObserver | null = null;
    let px = 0;
    let pt = 0;
    const frole = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const t = performance.now();
      const dt = (t - pt) / 1000;
      const vx = pt && dt > 0 && dt < 0.1 ? (e.clientX - px) / dt : 0;
      px = e.clientX;
      pt = t;
      if (!vx || !proche || !geo) return;
      const haut = fig.getBoundingClientRect().top;
      tags.forEach((tag, i) => {
        const r = tag.getBoundingClientRect();
        if (e.clientX < r.left - 16 || e.clientX > r.right + 16 || e.clientY < r.top || e.clientY > r.bottom) return;
        // Le point frôlé, sous le pivot, et la vitesse qu'il a déjà : le
        // pointeur ne fait que rattraper une part de l'écart.
        const bras = Math.max(24, e.clientY - haut - geo!.pivots[i].y);
        pousser(i, (FROTTEMENT * dt * (vx - bras * vitesse[i])) / bras);
      });
    };

    if (!calme) {
      // L'arrivée : au portant, les pièces partent l'une après l'autre quand
      // il est à moitié à l'écran ; à la chaîne, chacune quand elle y est (et
      // l'une après l'autre si elles y arrivent ensemble).
      const parties = new WeakSet<Element>();
      const partir = (i: number, rang: number) => {
        minuteurs.push(
          window.setTimeout(() => {
            if (geo) pousser(i, geo.reglage.elan * geo.reglage.pulsation);
          }, rang * DECALAGE)
        );
      };
      arrivee = new IntersectionObserver(
        (entrees) => {
          let rang = 0;
          for (const e of entrees) {
            if (e.target === fig) proche = e.isIntersecting;
            if (e.intersectionRatio < 0.5 || parties.has(e.target) || !geo) continue;
            if (e.target === fig && large.matches) {
              parties.add(fig);
              pendus.forEach((_, i) => partir(i, i));
            } else if (e.target !== fig && !large.matches) {
              parties.add(e.target);
              partir(tags.indexOf(e.target as HTMLElement), rang++);
            }
          }
        },
        { threshold: [0, 0.5] }
      );
      arrivee.observe(fig);
      tags.forEach((tag) => arrivee!.observe(tag));
      window.addEventListener("pointermove", frole, { passive: true });
    }

    return () => {
      fini = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(image);
      minuteurs.forEach((m) => clearTimeout(m));
      arrivee?.disconnect();
      suivi.disconnect();
      large.removeEventListener("change", remesurer);
      window.removeEventListener("pointermove", frole);
      [...pendus, ...tags].forEach((el) => (el.style.transform = ""));
      noeuds.forEach((noeud) => noeud && (noeud.style.transform = ""));
    };
  }, []);

  return (
    <figure ref={figure} className="portant">
      <svg className="portant-cordons" aria-hidden="true" focusable="false">
        {chaine.slice(1).map((p) => (
          <path key={p.id} />
        ))}
      </svg>
      <ol className="fil-chaine">
        {chaine.map((p, i) => {
          const suivante = chaine[i + 1];
          const lien = suivante ? lienEntre(p, suivante) : undefined;
          return (
            <li key={p.id} className="fil-maillon">
              <span className="mini-pendu">
                <a className="mini-tag" href={`#${p.id}`}>
                  <span className="oeillet" aria-hidden="true" />
                  <span className="mini-idx">{p.index}</span>
                  <span className="mini-nom">{p.name}</span>
                  <span className="mini-kind">{insecable(p.kind)}</span>
                </a>
              </span>
              {suivante &&
                (lien ? (
                  <p className="lien">
                    <span className="sr-only">
                      {work.labels.linked} {suivante.name} :{" "}
                    </span>
                    <code className="lien-via">{lien.via}</code>
                    <span className="lien-label">{insecable(lien.label)}</span>
                  </p>
                ) : (
                  <span className="lien" aria-hidden="true" />
                ))}
            </li>
          );
        })}
      </ol>
      <figcaption>{work.threadTitle}</figcaption>
    </figure>
  );
}
