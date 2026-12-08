"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Motion — tout ce qui bouge en dehors de l'étiquette (HangTag).
 *
 *  • Smooth scroll via Lenis, branché au ticker GSAP et à ScrollTrigger.
 *  • Ancres internes : défilement sous l'en-tête, puis focus sur la cible.
 *  • En-tête plein dès qu'on quitte le haut de page.
 *  • Section courante : repère de l'axe allumé, aria-current dans la nav.
 *  • Axe de gauche rempli au fil de la lecture.
 *  • Le fil de la capsule se trace quand le portant entre dans l'écran.
 *  • Au toucher (pas de survol), les captures et les écrans filmés passent
 *    en couleur à l'écran.
 *  • prefers-reduced-motion : défilement natif, fil déjà tracé.
 *
 * Tout est visible par défaut : les états de départ ne sont posés qu'ici.
 */
export default function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector<HTMLElement>("[data-header]");
    let lenis: Lenis | undefined;
    const raf = (time: number) => lenis?.raf(time * 1000);

    // --- Ancres internes ------------------------------------------------
    const versAncre = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const lien = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = lien?.getAttribute("href");
      if (!id || id === "#") return;
      const cible = document.getElementById(id.slice(1));
      if (!cible) return;
      e.preventDefault();
      const decalage = (header?.offsetHeight ?? 0) + 12;
      // La première section (le drop, la vitrine) remonte tout en haut.
      const enTete = cible === document.querySelector("main")?.firstElementChild;
      if (lenis) {
        lenis.scrollTo(cible, { offset: enTete ? 0 : -decalage });
      } else {
        cible.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }
      history.replaceState(null, "", id);
      cible.focus({ preventScroll: true });
    };
    document.addEventListener("click", versAncre);

    // --- Couleur à l'écran, au toucher ------------------------------------
    let regard: IntersectionObserver | undefined;
    if (matchMedia("(hover: none)").matches) {
      regard = new IntersectionObserver(
        (entrees) =>
          entrees.forEach((e) => e.target.classList.toggle("is-vu", e.isIntersecting)),
        { threshold: 0.6 }
      );
      document.querySelectorAll("[data-regard]").forEach((el) => regard?.observe(el));
    }

    const ctx = gsap.context(() => {
      // --- Smooth scroll -------------------------------------------------
      if (!reduce) {
        lenis = new Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
      }

      // --- En-tête plein hors du haut de page ------------------------------
      if (header) {
        // La fin dépasse le bas de page : l'en-tête reste plein tout en bas.
        ScrollTrigger.create({
          start: 24,
          end: () => ScrollTrigger.maxScroll(window) + 100,
          onToggle: (self) => {
            header.dataset.solid = String(self.isActive);
          },
        });
      }

      // --- Section courante -----------------------------------------------
      const allumer = (id: string) => {
        document.querySelectorAll<HTMLElement>("[data-nav]").forEach((a) => {
          if (a.dataset.nav === id) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
        document.querySelectorAll<HTMLElement>("[data-axe]").forEach((t) => {
          t.dataset.on = String(t.dataset.axe === id);
        });
      };
      document.querySelectorAll<HTMLElement>("[data-axe]").forEach((t) => {
        const section = document.getElementById(t.dataset.axe ?? "");
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => self.isActive && allumer(section.id),
        });
      });

      // --- Axe rempli au fil de la lecture (accueil seulement) --------------
      if (document.querySelector("[data-axe-plein]")) {
        gsap.fromTo(
          "[data-axe-plein]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: true },
          }
        );
      }

      // --- Le fil de la capsule se trace -----------------------------------
      if (!reduce) {
        gsap.utils.toArray<HTMLElement>("[data-fil]").forEach((fil) => {
          const traits = fil.querySelectorAll("[data-fil-trait]");
          const etiquettes = fil.querySelectorAll("[data-fil-label]");
          gsap.set(traits, { strokeDasharray: 1, strokeDashoffset: 1 });
          gsap.set(etiquettes, { opacity: 0, y: 8 });
          ScrollTrigger.create({
            trigger: fil,
            start: "top 72%",
            once: true,
            onEnter: () => {
              gsap
                .timeline({ defaults: { ease: "expo.out" } })
                .to(traits, { strokeDashoffset: 0, duration: 1.2, stagger: 0.22 })
                .to(etiquettes, { opacity: 1, y: 0, duration: 0.8, stagger: 0.11 }, 0.35);
            },
          });
        });
      }

      // Recalage après chargement des polices.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    }, root);

    return () => {
      document.removeEventListener("click", versAncre);
      regard?.disconnect();
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
