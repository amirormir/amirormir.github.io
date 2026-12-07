import { content } from "@/data/content";
import type { ExperienceItem } from "@/data/content";

/**
 * Expérience — l'expérience en entreprise, placée avant les projets perso :
 * c'est l'argument le plus lourd du dossier. Même grammaire visuelle que la
 * section Projets (eyebrow en colonne, filets, chips monospace), mais en
 * fiches plus compactes.
 */
export default function Experience() {
  const { experience } = content;

  return (
    <section
      id="experience"
      className="relative border-t border-line px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* En-tête de section */}
        <div className="mb-20 grid gap-8 md:grid-cols-12 md:items-end">
          <p data-reveal className="mono-label md:col-span-3">
            {experience.eyebrow}
          </p>
          <div className="md:col-span-9">
            <h2
              data-reveal
              className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.02em]"
            >
              {experience.title}
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-2xl text-lg leading-relaxed text-ash"
            >
              {experience.intro}
            </p>
          </div>
        </div>

        {/* Postes */}
        <div className="flex flex-col gap-16 md:gap-20">
          {experience.items.map((item) => (
            <ExperienceCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Une fiche poste : en-tête daté, résumé, réalisations, stack. */
function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <article
      id={item.id}
      className={`hair-hover scroll-mt-24 border-t pt-10 md:pt-12 ${
        item.featured ? "border-line-strong" : "border-line"
      }`}
    >
      <div className="grid gap-8 md:grid-cols-12">
        {/* Colonne gauche : index, période, contrat */}
        <div className="md:col-span-3">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint">
            <span>{item.index}</span>
            {item.duration && (
              <span className="rounded-full border border-line px-3 py-1 text-[var(--color-cyan)]">
                {item.duration}
              </span>
            )}
          </div>

          <p
            data-reveal
            className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ash"
          >
            {item.period}
          </p>
          <p
            data-reveal
            className="mt-2 font-mono text-[0.68rem] leading-relaxed tracking-[0.1em] text-faint"
          >
            {item.contract}
          </p>
        </div>

        {/* Colonne droite : poste, résumé, réalisations, stack */}
        <div className="md:col-span-9">
          <h3
            data-reveal
            className="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] font-medium leading-tight tracking-[-0.015em] text-white"
          >
            {item.role}
          </h3>
          <p
            data-reveal
            className="mt-2 font-mono text-[0.75rem] uppercase tracking-[0.18em] text-[var(--color-iris)]"
          >
            {item.company}
            <span className="text-faint"> · {item.location}</span>
          </p>

          <p
            data-reveal
            className="mt-6 max-w-3xl text-lg leading-relaxed text-ash"
          >
            {item.summary}
          </p>

          {item.achievements.length > 0 && (
            <ul className="mt-8 grid max-w-3xl gap-4">
              {item.achievements.map((achievement) => (
                <li
                  key={achievement}
                  data-reveal
                  className="border-l border-line pl-4 text-[0.95rem] leading-relaxed text-mist"
                >
                  {achievement}
                </li>
              ))}
            </ul>
          )}

          <ul data-reveal className="mt-8 flex flex-wrap gap-2">
            {item.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] tracking-[0.06em] text-ash"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
