import Image from "next/image";
import type { Project } from "@/data/content";

/** Fiche projet réutilisable — rendue comme une « spec » technique annotée. */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      id={project.id}
      data-reveal
      className="hair-hover scroll-mt-24 border-t border-line pt-10 md:pt-14"
    >
      {/* Ligne d'en-tête : métadonnées en monospace */}
      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint">
        <span className="text-[var(--color-iris)]">{project.index}</span>
        <span className="text-ash">{project.kind}</span>
        <span>{project.year}</span>
        <span className="ml-auto rounded-full border border-line px-3 py-1">
          {project.status}
        </span>
      </div>

      <div className="grid gap-10 md:grid-cols-12">
        {/* Colonne titre + accroche (fond décoratif optionnel derrière) */}
        <div className="relative md:col-span-5">
          {project.backdrop && (
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-4 overflow-hidden rounded-xl"
            >
              <Image
                src={project.backdrop}
                alt=""
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-center opacity-25"
                style={{
                  maskImage:
                    "radial-gradient(115% 90% at 50% 30%, #000 0%, transparent 78%)",
                  WebkitMaskImage:
                    "radial-gradient(115% 90% at 50% 30%, #000 0%, transparent 78%)",
                }}
              />
              {/* Voile sombre pour garder le texte lisible */}
              <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink" />
            </div>
          )}

          <div className="relative z-10">
            {project.logo && (
              <Image
                src={project.logo}
                alt={`Logo ${project.name}`}
                width={project.logoWidth ?? 64}
                height={project.logoHeight ?? 64}
                className="mb-5 h-12 w-auto rounded-md object-contain"
              />
            )}

            <h3 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.02em]">
              {project.name}
            </h3>

            <p className="mt-6 max-w-md text-lg leading-snug text-mist">
              {project.tagline}
            </p>

          {/* Stack */}
          <ul className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] tracking-[0.06em] text-ash"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Liens */}
          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-mist transition-colors hover:text-[var(--color-iris)]"
                >
                  {link.label}
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              ))}
            </div>
          )}
          </div>
        </div>

        {/* Colonne description + points forts */}
        <div className="md:col-span-7">
          <div className="grid gap-5 md:max-w-2xl">
            {project.description.map((p, i) => (
              <p key={i} className="leading-relaxed text-ash">
                {p}
              </p>
            ))}
          </div>

          <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <div key={h.title} className="border-l border-line pl-4">
                <dt className="mb-1.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mist">
                  {h.title}
                </dt>
                <dd className="text-sm leading-relaxed text-ash">{h.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Galerie de captures (optionnelle, pilotée depuis content.ts) */}
      {project.media && project.media.length > 0 && (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16 md:gap-8">
          {project.media.map((shot) => (
            <figure key={shot.src} data-reveal className="group relative">
              {/* Halo signature au survol */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-3 rounded-2xl bg-gradient-to-br from-[var(--color-iris)] to-[var(--color-cyan)] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-20"
              />
              <div className="relative overflow-hidden rounded-lg border border-line bg-void transition-colors duration-500 group-hover:border-line-strong">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 768px) 44vw, 92vw"
                  className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-3 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
                <span className="text-[var(--color-iris)]">↳</span>
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}
