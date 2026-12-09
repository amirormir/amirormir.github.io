"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";

type Face = "avant" | "dos";

/** Angle de repos de l'étiquette, en degrés (celui du croquis). */
const REPOS = -3.5;
/** Rappel du ressort et frottement : un balancement lent qui s'éteint. */
const RAIDEUR = 34;
const AMORTI = 2.1;

/** Chaque poussée sur l'étiquette, annoncée à la breloque du cordon (vitesse en °/s). */
export const SECOUSSE = "etiquette:secousse";

/**
 * HangTag — l'étiquette suspendue du hero, le seul moment écrit du site.
 *
 *  • Elle pend à son œillet, déjà visible, puis se balance (ressort amorti).
 *  • Le pointeur qui la frôle la pousse, plus fort vers le bas de l'étiquette.
 *  • Le bouton la retourne : l'avant (les faits) et le dos (le label).
 *  • Chaque poussée est annoncée (SECOUSSE) : la breloque du cordon se tord.
 *  • prefers-reduced-motion : elle pend, immobile, et se retourne sans rotation.
 *
 * Le pendule porte la rotation, l'étiquette porte le retournement.
 */
export default function HangTag({
  front,
  back,
  code,
  stub,
  labels,
}: {
  front: ReactNode;
  back: ReactNode;
  /** Le code-barres, imprimé au pied des deux faces, à côté du bouton. */
  code: ReactNode;
  stub: ReactNode;
  labels: { toBack: string; toFront: string };
}) {
  const pendule = useRef<HTMLDivElement>(null);
  const versDos = useRef<HTMLButtonElement>(null);
  const versAvant = useRef<HTMLButtonElement>(null);
  const pousser = useRef<(vitesse: number) => void>(() => {});
  const retournee = useRef(false);
  const [face, setFace] = useState<Face>("avant");

  useEffect(() => {
    const el = pendule.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let angle = REPOS;
    let vitesse = 0;
    let dernier = 0;
    let raf = 0;

    const pas = (t: number) => {
      // Une image restée en attente pendant une longue tâche porte une heure
      // antérieure à la poussée : jamais de pas négatif, il emballerait le ressort.
      const dt = Math.max(0, Math.min(0.032, (t - dernier) / 1000));
      dernier = t;
      vitesse += (-RAIDEUR * (angle - REPOS) - AMORTI * vitesse) * dt;
      angle += vitesse * dt;
      if (Math.abs(angle - REPOS) < 0.005 && Math.abs(vitesse) < 0.02) {
        angle = REPOS;
        vitesse = 0;
        raf = 0;
        el.style.transform = "";
        return;
      }
      el.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      raf = requestAnimationFrame(pas);
    };

    pousser.current = (v) => {
      vitesse += v;
      window.dispatchEvent(new CustomEvent(SECOUSSE, { detail: v }));
      if (raf) return;
      dernier = performance.now();
      raf = requestAnimationFrame(pas);
    };

    // L'étiquette vient d'être accrochée : elle part de son angle de repos.
    pousser.current(-46);

    let px = 0;
    let pt = 0;
    const frole = (e: PointerEvent) => {
      const t = performance.now();
      const dt = t - pt;
      const vx = pt && dt > 0 && dt < 100 ? ((e.clientX - px) / dt) * 1000 : 0;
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
      const levier = Math.min(1, Math.max(0.15, (e.clientY - r.top) / r.height));
      pousser.current(Math.max(-28, Math.min(28, -vx * 0.012 * levier)));
    };

    let y = window.scrollY;
    const secoue = () => {
      const dy = window.scrollY - y;
      y = window.scrollY;
      if (Math.abs(dy) < 2 || el.getBoundingClientRect().bottom < 0) return;
      pousser.current(Math.max(-6, Math.min(6, dy * 0.05)));
    };

    window.addEventListener("pointermove", frole, { passive: true });
    window.addEventListener("scroll", secoue, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", frole);
      window.removeEventListener("scroll", secoue);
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
    pousser.current(vers === "dos" ? 16 : -16);
  };

  return (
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
  );
}
