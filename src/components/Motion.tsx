"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Motion — orchestration centrale du mouvement.
 *
 *  • Smooth scroll via Lenis, branché au ticker GSAP et à ScrollTrigger.
 *  • Reveal d'entrée du hero (lignes masquées + fondus).
 *  • Reveals au scroll pour tout élément [data-reveal].
 *  • Parallaxe légère pour [data-parallax].
 *  • Tracé de la ligne d'écosystème [data-ecosystem-path] au scroll.
 *  • Barre de progression [data-progress].
 *  • Respecte intégralement prefers-reduced-motion (état final figé).
 */
export default function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // --- Reduced motion : on rend tout visible et on s'arrête là. ----------
    // On pose un transform inline (yPercent:0) qui prime sur la règle CSS
    // « translateY(110%) » — surtout PAS de clearProps, sinon le CSS
    // re-cache les lignes masquées (titre + mot géant).
    if (reduce) {
      gsap.set("[data-reveal]", { opacity: 1, y: 0 });
      gsap.set("[data-reveal-line] > span", { yPercent: 0, opacity: 1 });
      return;
    }

    let lenis: Lenis | undefined;
    const raf = (time: number) => lenis?.raf(time * 1000);

    const ctx = gsap.context(() => {
      // --- Smooth scroll -------------------------------------------------
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // Navigation interne : on délègue les ancres à Lenis.
      const anchors =
        root.current?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? [];
      anchors.forEach((a) => {
        a.addEventListener("click", (e) => {
          const id = a.getAttribute("href");
          if (!id || id === "#") return;
          const target = document.querySelector(id);
          if (!target) return;
          e.preventDefault();
          lenis?.scrollTo(target as HTMLElement, { offset: -40 });
        });
      });

      // --- États initiaux (cohérents avec le CSS pour éviter le flash) ---
      gsap.set("[data-reveal]", { opacity: 0, y: 30 });
      gsap.set("[data-reveal-line] > span", { yPercent: 110 });

      // --- Timeline d'entrée du hero -------------------------------------
      const intro = gsap.timeline({
        defaults: { ease: "expo.out" },
        delay: 0.15,
      });
      intro
        .to("#hero [data-reveal-line] > span", {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.1,
        })
        .to(
          "#hero [data-reveal]",
          { opacity: 1, y: 0, duration: 1, stagger: 0.09, ease: "power3.out" },
          "-=0.75"
        );

      // --- Reveals au scroll (hors hero) ---------------------------------
      gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .filter((el) => !el.closest("#hero"))
        .forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

      // --- Parallaxe légère ----------------------------------------------
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.15");
        gsap.to(el, {
          yPercent: -speed * 100,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // --- Tracé des lignes d'écosystème (un connecteur par lien) --------
      root.current
        ?.querySelectorAll<SVGPathElement>("[data-ecosystem-path]")
        .forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: path.closest("[data-ecosystem]") as HTMLElement,
              start: "top 85%",
              end: "bottom 65%",
              scrub: true,
            },
          });
        });

      // --- Barre de progression ------------------------------------------
      const progress = root.current?.querySelector<HTMLElement>(
        "[data-progress]"
      );
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
          }
        );
      }

      // Recalage après chargement des polices.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    }, root);

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
