"use client";

import { useEffect, useRef } from "react";

/** Côté de la texture, en pixels CSS : le motif se répète tous les 160 px. */
const COTE = 160;

/**
 * Grain — la pellicule posée sur tout ce qui est à l'écran : une texture tirée
 * au hasard par la page (aucune image à charger), qui se développe en fondu
 * une fois prête, puis saute dix fois par seconde. La feuille de style la fige
 * sous prefers-reduced-motion ; sans JavaScript, il n'y a pas de grain.
 */
export default function Grain() {
  const calque = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = calque.current;
    if (!el) return;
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
          el.style.setProperty("--bruit", `url(${adresse})`);
          el.dataset.pret = "";
        });
    });
    return () => {
      annule = true;
      el.style.removeProperty("--bruit");
      delete el.dataset.pret;
      if (adresse) URL.revokeObjectURL(adresse);
    };
  }, []);

  return <div ref={calque} className="grain" aria-hidden="true" />;
}
