"use client";

import { useEffect, useRef, useState } from "react";
import type { Availability } from "@/data/content";
import { insecable } from "@/lib/typo";
import Icon from "./Icon";

/** Une entrée de navigation : une ancre de la page ou une autre page. */
export interface MenuLien {
  id: string;
  label: string;
  href: string;
  /** Repère affiché devant le libellé, ex. "01". */
  index?: string;
  /** Ancre suivie par la section courante (accueil). */
  ancre?: boolean;
  /** La page où l'on se trouve. */
  courant?: boolean;
  /** Le chemin du retour, précédé d'une flèche. */
  retour?: boolean;
}

/**
 * Menu — la navigation au téléphone : un panneau plein écran, ouvert par
 * l'étiquette « Menu ». Échap ou « Fermer » le referment, le focus reste
 * dans le panneau tant qu'il est ouvert.
 */
export default function Menu({
  liens,
  labels,
  cv,
  name,
  origin,
}: {
  liens: MenuLien[];
  labels: { menu: string; close: string; mainNav: string };
  cv: Availability["cv"];
  name: string;
  origin: string;
}) {
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);
  const panneau = useRef<HTMLDivElement>(null);
  const fermer = useRef<HTMLButtonElement>(null);
  // Fermé par un lien : le focus part vers la section, pas vers le bouton.
  const rendreFocus = useRef(true);

  useEffect(() => {
    if (!ouvert) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    rendreFocus.current = true;
    fermer.current?.focus();

    const clavier = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOuvert(false);
        return;
      }
      if (e.key !== "Tab" || !panneau.current) return;
      const focusables = panneau.current.querySelectorAll<HTMLElement>("a, button");
      const premier = focusables[0];
      const dernier = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === premier) {
        e.preventDefault();
        dernier.focus();
      } else if (!e.shiftKey && document.activeElement === dernier) {
        e.preventDefault();
        premier.focus();
      }
    };
    const grandEcran = matchMedia("(min-width: 1024px)");
    const auGrandEcran = () => grandEcran.matches && setOuvert(false);

    document.addEventListener("keydown", clavier);
    grandEcran.addEventListener("change", auGrandEcran);
    return () => {
      html.style.overflow = "";
      document.removeEventListener("keydown", clavier);
      grandEcran.removeEventListener("change", auGrandEcran);
      if (rendreFocus.current) bouton.current?.focus({ preventScroll: true });
    };
  }, [ouvert]);

  const versLien = () => {
    rendreFocus.current = false;
    // Libère le défilement tout de suite : l'ancre doit pouvoir défiler.
    document.documentElement.style.overflow = "";
    setOuvert(false);
  };

  return (
    <>
      <button
        ref={bouton}
        type="button"
        className="menu-bouton"
        aria-expanded={ouvert}
        aria-controls="menu-panneau"
        onClick={() => setOuvert(true)}
      >
        {labels.menu}
        <span className="barres-menu" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        ref={panneau}
        id="menu-panneau"
        className="menu-panneau"
        role="dialog"
        aria-modal="true"
        aria-label={labels.mainNav}
        hidden={!ouvert}
        data-lenis-prevent
      >
        <div className="menu-haut">
          <p className="tissee">
            <b>{name}</b>
            <small>{insecable(origin)}</small>
          </p>
          <button
            ref={fermer}
            type="button"
            className="menu-bouton"
            onClick={() => setOuvert(false)}
          >
            {labels.close}
            <Icon name="fermer" />
          </button>
        </div>

        <nav aria-label={labels.mainNav}>
          <ul className="menu-liens">
            {liens.map((lien) => (
              <li key={lien.id}>
                <a
                  href={lien.href}
                  data-nav={lien.ancre ? lien.id : undefined}
                  aria-current={lien.courant ? "page" : undefined}
                  onClick={versLien}
                >
                  {lien.index && <span className="idx">{lien.index}</span>}
                  {lien.retour && <Icon name="fleche-gauche" />}
                  {lien.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-pied">
          <a className="bouton bouton--plein" href={cv.href} download={cv.fileName}>
            {cv.label}
            <Icon name="fleche-bas" />
          </a>
        </div>
      </div>
    </>
  );
}
