"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Côté de la texture, en pixels CSS : le motif se répète tous les 160 px. */
const COTE = 160;

type Point = readonly [number, number];

/** Quatre sondes sans taille posées aux coins d'un élément (ou deux aux bouts d'un trait). */
const sonder = (hote: HTMLElement, coins: Point[]) =>
  coins.map(([x, y]) => {
    const sonde = document.createElement("i");
    sonde.style.cssText = `position:absolute;left:${x}%;top:${y}%;width:0;height:0;margin:0;padding:0;border:0`;
    hote.append(sonde);
    return sonde;
  });

/** Ne garde du polygone que le côté du trait [a, b] où se trouve son premier sommet. */
const couper = (polygone: Point[], [a, b]: Point[]) => {
  const cote = (p: Point) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const sens = Math.sign(cote(polygone[0])) || 1;
  const garde: Point[] = [];
  polygone.forEach((p, i) => {
    const q = polygone[(i + 1) % polygone.length];
    const cp = cote(p) * sens;
    const cq = cote(q) * sens;
    if (cp >= 0) garde.push(p);
    if (cp * cq < 0) {
      const t = cp / (cp - cq);
      garde.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  });
  return garde;
};

/**
 * Grain — la pellicule posée sur la page : une texture tirée au hasard par la
 * page (aucune image à charger), qui se développe en fondu une fois prête,
 * puis saute dix fois par seconde.
 *
 *  • Elle épargne les preuves : le calque suit la page et y découpe la place
 *    de chaque capture et de chaque écran filmé (data-net). Un écran rangé
 *    dans un sachet n'est découpé que jusqu'au bord de la face (data-bord).
 *  • L'en-tête et le menu, fixes, portent leur propre grain (globals.css).
 *  • La feuille de style la fige sous prefers-reduced-motion ; sans
 *    JavaScript, il n'y a pas de grain.
 */
export default function Grain() {
  const calque = useRef<HTMLDivElement>(null);
  const page = usePathname();

  // La texture, une fois pour toutes : elle sert aussi à l'en-tête et au menu.
  useEffect(() => {
    const racine = document.documentElement;
    // Un point par pixel de l'écran, jusqu'à deux par pixel CSS.
    const n = Math.round(COTE * Math.min(window.devicePixelRatio || 1, 2));
    const toile = document.createElement("canvas");
    toile.width = toile.height = n;
    const ctx = toile.getContext("2d");
    if (!ctx) return;
    // Des points clairs et sombres, presque tous transparents.
    const image = ctx.createImageData(n, n);
    for (let i = 0; i < image.data.length; i += 4) {
      const r = Math.random();
      const clair = r > 0.5;
      const force = Math.pow(Math.abs(r - 0.5) * 2, 2.2);
      image.data[i] = image.data[i + 1] = image.data[i + 2] = clair ? 255 : 0;
      image.data[i + 3] = Math.round(force * 255 * (clair ? 0.4 : 0.55));
    }
    ctx.putImageData(image, 0, 0);

    let adresse = "";
    let annule = false;
    toile.toBlob((blob) => {
      if (!blob || annule) return;
      adresse = URL.createObjectURL(blob);
      // La texture décodée d'abord : le calque se développe en fondu, sans à-coup.
      const texture = new Image();
      texture.src = adresse;
      texture
        .decode()
        .catch(() => {})
        .then(() => {
          if (annule) return;
          racine.style.setProperty("--bruit", `url(${adresse})`);
          racine.dataset.grain = "";
        });
    });
    return () => {
      annule = true;
      racine.style.removeProperty("--bruit");
      delete racine.dataset.grain;
      if (adresse) URL.revokeObjectURL(adresse);
    };
  }, []);

  // Le calque prend la hauteur de la page et y découpe les captures, à chaque
  // page et à chaque changement de mise en page (polices, largeur, médias).
  useEffect(() => {
    const el = calque.current;
    if (!el) return;
    let raf = 0;

    const decouper = () => {
      raf = 0;
      const corps = document.body.getBoundingClientRect();
      const hauteur = Math.ceil(corps.bottom - el.getBoundingClientRect().top);
      el.style.height = `${hauteur}px`;

      // Toutes les sondes d'abord, puis toutes les lectures : une seule mise en page.
      const nets = [...document.querySelectorAll<HTMLElement>("[data-net]")];
      const releves = nets.map((net) => {
        const bord = net.parentElement?.querySelector<HTMLElement>(":scope > [data-bord]");
        return {
          coins: sonder(net, [[0, 0], [100, 0], [100, 100], [0, 100]]),
          bord: bord ? sonder(bord, [[0, 0], [100, 0]]) : [],
        };
      });
      const origine = el.getBoundingClientRect();
      const lire = (sondes: HTMLElement[]) =>
        sondes.map((s): Point => {
          const r = s.getBoundingClientRect();
          return [r.left - origine.left, r.top - origine.top];
        });
      const trous = releves.map(({ coins, bord }) =>
        bord.length ? couper(lire(coins), lire(bord)) : lire(coins)
      );
      releves.forEach(({ coins, bord }) => [...coins, ...bord].forEach((s) => s.remove()));

      const chemin = trous
        .filter((t) => t.length > 2)
        .map((t) => `M${t.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`)
        .join("");
      el.style.clipPath = chemin
        ? `path(evenodd, "M0 0H${el.offsetWidth}V${hauteur}H0Z${chemin}")`
        : "";
    };
    const bientot = () => {
      if (!raf) raf = requestAnimationFrame(decouper);
    };

    const suivi = new ResizeObserver(bientot);
    suivi.observe(document.body);
    document.querySelectorAll("[data-net]").forEach((net) => suivi.observe(net));
    document.fonts?.ready.then(bientot);
    bientot();
    return () => {
      cancelAnimationFrame(raf);
      suivi.disconnect();
    };
  }, [page]);

  return <div ref={calque} className="grain" aria-hidden="true" />;
}
