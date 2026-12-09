"use client";

import { useEffect, useRef, useState } from "react";
import type { ScreenMedia } from "@/data/content";
import Icon from "./Icon";

/**
 * Ecran — une vraie session filmée, en boucle muette, dans un téléphone ou
 * une fenêtre de navigateur. Elle ne tourne que quand on la voit, s'arrête
 * d'un bouton, et reste sur son affiche quand le système demande moins de
 * mouvement. En gris au repos, en couleur quand on la regarde (data-regard) ;
 * jamais sous la pellicule (data-net).
 */
export default function Ecran({
  media,
  kind,
  address,
  labels,
}: {
  media: ScreenMedia;
  kind: "telephone" | "navigateur";
  address?: string;
  labels: { pause: string; play: string };
}) {
  const video = useRef<HTMLVideoElement>(null);
  // null tant qu'on ne sait pas si le système demande moins de mouvement.
  const [voulu, setVoulu] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVoulu(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    const v = video.current;
    if (!v) return;
    const vue = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.2,
    });
    vue.observe(v);
    return () => vue.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v || voulu === null) return;
    if (voulu && visible) v.play().catch(() => {});
    else v.pause();
  }, [voulu, visible]);

  const enMarche = voulu !== false;

  return (
    <>
      <div className={`ecran ecran--${kind}`} data-regard data-net>
        {kind === "navigateur" && (
          <div className="ecran-barre" aria-hidden="true">
            <span>{address}</span>
          </div>
        )}
        <video
          ref={video}
          className="ecran-video"
          width={media.width}
          height={media.height}
          style={{ aspectRatio: `${media.width} / ${media.height}` }}
          poster={media.poster}
          aria-label={media.alt}
          muted
          loop
          playsInline
          preload="none"
        >
          <source src={media.video} type="video/webm" />
        </video>
      </div>
      <button
        type="button"
        className="ecran-bouton"
        onClick={() => setVoulu(!enMarche)}
      >
        <Icon name={enMarche ? "pause" : "lecture"} />
        <span className="ecran-bouton-texte">{enMarche ? labels.pause : labels.play}</span>
      </button>
    </>
  );
}
