"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";

type Face = "avant" | "dos";

/** Angle de repos de l'étiquette sur son cordon, en degrés (celui du croquis). */
const REPOS = -3.5;

/**
 * L'étiquette pend à son cordon, qui pend d'une attache hors du cadre, 14 u
 * au-dessus du bord (globals.css, .suspension) : un pendule double. Il bouge
 * de deux façons à la fois, chacune un ressort amorti :
 *  • le balancement : cordon et étiquette ensemble autour de l'attache,
 *    l'étiquette penchant un quart de plus que le cordon ; 1,6 s par
 *    aller-retour, posé en 5 s ;
 *  • le sursaut : l'étiquette pivote sur son œillet à contre-sens du cordon,
 *    deux fois par seconde, éteint en moins d'une seconde.
 * Pour chacun : pulsation (rad/s), amortissement, inclinaison de l'étiquette
 * pour un radian de cordon, masse (u², elle répartit une poussée entre les
 * deux) et amplitude maximale (rad). Calculés pour un cordon de 25 u et une
 * étiquette de 24,5 × 41 u.
 */
const MODES = [
  { pulsation: 3.93, amorti: 0.25, etiquette: 1.262, masse: 2678, borne: 0.026 },
  { pulsation: 12.04, amorti: 0.35, etiquette: -1.053, masse: 238, borne: 0.012 },
] as const;
/** De l'attache à l'œillet, puis de l'œillet au pied de l'étiquette (u). */
const CORDON = 25;
const PIED = 39.3;
/** Du haut de l'étiquette au centre de son œillet (u). */
const OEILLET = 1.6875;
/** L'accroche : l'élan d'un balancement de 1,8°, que l'amortissement arrête à 1,3° (une vingtaine de pixels au pied). */
const ACCROCHE = (1.8 * Math.PI) / 180;
/** Le pointeur qui la frôle l'entraîne : part de l'écart de vitesse rattrapée par seconde. */
const FROTTEMENT = 0.2;
/** Le bouton qui la retourne la pousse là où il est, 30 u sous l'œillet (u/s). */
const RETOURNEMENT = 1.2;

/** Chaque poussée sur l'étiquette, annoncée à la breloque du cordon (vitesse de balancement donnée au pied, en u/s). */
export const SECOUSSE = "etiquette:secousse";

/**
 * HangTag — l'étiquette suspendue du hero, le seul moment écrit du site.
 *
 *  • Elle pend à son cordon (attache : le cordon et sa breloque), déjà
 *    visible, puis se balance avec lui : elle vient d'être accrochée.
 *  • Le pointeur qui la frôle l'entraîne un peu, sans jamais aller plus vite
 *    que lui : poussée vers le pied, elle pivote ; vers l'œillet, c'est le
 *    cordon qui part.
 *  • Le bouton la retourne : l'avant (les faits) et le dos (le label).
 *  • Chaque poussée est annoncée (SECOUSSE) : la breloque du cordon se tord.
 *  • prefers-reduced-motion : elle pend, immobile, et se retourne sans rotation.
 *
 * La suspension tourne autour de l'attache, le pendule autour de l'œillet,
 * l'étiquette porte le retournement.
 */
export default function HangTag({
  attache,
  front,
  back,
  code,
  stub,
  labels,
}: {
  /** Ce qui pend avec elle : le cordon et sa breloque. */
  attache: ReactNode;
  front: ReactNode;
  back: ReactNode;
  /** Le code-barres, imprimé au pied des deux faces, à côté du bouton. */
  code: ReactNode;
  stub: ReactNode;
  labels: { toBack: string; toFront: string };
}) {
  const suspension = useRef<HTMLDivElement>(null);
  const pendule = useRef<HTMLDivElement>(null);
  const versDos = useRef<HTMLButtonElement>(null);
  const versAvant = useRef<HTMLButtonElement>(null);
  const pousser = useRef<(force: number, sous: number) => void>(() => {});
  const retournee = useRef(false);
  const [face, setFace] = useState<Face>("avant");

  useEffect(() => {
    const haut = suspension.current;
    const el = pendule.current;
    if (!haut || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // L'élongation et la vitesse de chaque mode (rad, rad/s).
    const q = [0, 0];
    const v = [0, 0];
    let dernier = 0;
    let raf = 0;

    const poser = () => {
      const cordon = q[0] + q[1];
      const etiquette = MODES[0].etiquette * q[0] + MODES[1].etiquette * q[1];
      const deg = 180 / Math.PI;
      haut.style.transform = `rotate(${(cordon * deg).toFixed(3)}deg)`;
      el.style.transform = `rotate(${(REPOS + (etiquette - cordon) * deg).toFixed(3)}deg)`;
    };

    const pas = (t: number) => {
      // Une image restée en attente pendant une longue tâche porte une heure
      // antérieure à la poussée : jamais de pas négatif, il emballerait le ressort.
      const dt = Math.max(0, Math.min(0.032, (t - dernier) / 1000));
      dernier = t;
      // Des pas de 8 ms au plus : le sursaut reste juste.
      const n = Math.ceil(dt / 0.008);
      for (let k = 0; k < n; k++) {
        MODES.forEach((m, i) => {
          v[i] += (-m.pulsation * m.pulsation * q[i] - 2 * m.amorti * m.pulsation * v[i]) * (dt / n);
          q[i] += v[i] * (dt / n);
        });
      }
      if (MODES.every((m, i) => Math.hypot(q[i], v[i] / m.pulsation) < 2e-4)) {
        q.fill(0);
        v.fill(0);
        raf = 0;
        haut.style.transform = "";
        el.style.transform = "";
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

    // Le balancement donné au pied de l'étiquette, annoncé à la breloque :
    // elle se tord d'autant plus que l'étiquette se balance (le sursaut,
    // trop bref, ne compte pas).
    const annoncer = (avant: number) => {
      const pied = (CORDON + PIED * MODES[0].etiquette) * (v[0] - avant);
      window.dispatchEvent(new CustomEvent(SECOUSSE, { detail: pied }));
    };

    // Une poussée horizontale (u/s) à `sous` u sous l'œillet, répartie entre
    // les deux modes ; aucun ne dépasse sa borne.
    pousser.current = (force, sous) => {
      const avant = v[0];
      MODES.forEach((m, i) => {
        v[i] += ((CORDON + sous * m.etiquette) * force) / m.masse;
        const borne = m.borne * m.borne;
        if (q[i] * q[i] + (v[i] / m.pulsation) ** 2 > borne) {
          v[i] = Math.sign(v[i]) * m.pulsation * Math.sqrt(Math.max(0, borne - q[i] * q[i]));
        }
      });
      annoncer(avant);
      lancer();
    };

    // L'étiquette vient d'être accrochée : un balancement pur, sans sursaut.
    v[0] = -(ACCROCHE / MODES[0].etiquette) * MODES[0].pulsation;
    annoncer(0);
    lancer();

    let px = 0;
    let pt = 0;
    const frole = (e: PointerEvent) => {
      const t = performance.now();
      const dt = (t - pt) / 1000;
      const vx = pt && dt > 0 && dt < 0.1 ? (e.clientX - px) / dt : 0;
      px = e.clientX;
      pt = t;
      if (!vx) return;
      const r = el.getBoundingClientRect();
      const dedans =
        e.clientX > r.left - 24 &&
        e.clientX < r.right + 24 &&
        e.clientY > r.top &&
        e.clientY < r.bottom;
      if (!dedans) return;
      // Le point frôlé, sous l'œillet, et la vitesse qu'il a déjà : le
      // pointeur ne fait que rattraper une part de l'écart.
      const u = parseFloat(getComputedStyle(el).fontSize);
      const sous = Math.min(PIED, Math.max(0, (e.clientY - r.top) / u - OEILLET));
      const bras = MODES.map((m) => CORDON + sous * m.etiquette);
      const deja = bras[0] * v[0] + bras[1] * v[1];
      const souplesse =
        (bras[0] * bras[0]) / MODES[0].masse + (bras[1] * bras[1]) / MODES[1].masse;
      pousser.current((FROTTEMENT * dt * (vx / u - deja)) / souplesse, sous);
    };

    window.addEventListener("pointermove", frole, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", frole);
      haut.style.transform = "";
      el.style.transform = "";
    };
  }, []);

  // Après un retournement, le focus suit la face visible.
  useEffect(() => {
    if (!retournee.current) return;
    (face === "dos" ? versAvant : versDos).current?.focus({ preventScroll: true });
  }, [face]);

  const retourner = (vers: Face) => {
    retournee.current = true;
    setFace(vers);
    pousser.current(vers === "dos" ? RETOURNEMENT : -RETOURNEMENT, 30);
  };

  return (
    <div ref={suspension} className="suspension">
      {attache}
      <div ref={pendule} className="pendule sur-clair">
        <div className="etiquette" data-face={face}>
          <div className="face" inert={face !== "avant"}>
            <div className="tag-corps">
              {front}
              <div className="tag-pied">
                {code}
                <button
                  ref={versDos}
                  type="button"
                  className="retourner"
                  onClick={() => retourner("dos")}
                >
                  {labels.toBack}
                  <Icon name="retourner" />
                </button>
              </div>
            </div>
            {stub}
          </div>
          <div className="face face--dos" inert={face !== "dos"}>
            <div className="tag-corps">
              {back}
              <div className="tag-pied">
                {code}
                <button
                  ref={versAvant}
                  type="button"
                  className="retourner"
                  onClick={() => retourner("avant")}
                >
                  {labels.toFront}
                  <Icon name="retourner" />
                </button>
              </div>
            </div>
            {stub}
          </div>
        </div>
      </div>
    </div>
  );
}
