import { content } from "@/data/content";
import ProjectCard from "./ProjectCard";

/**
 * Projects — la sélection. Quand un projet est relié au précédent
 * (linkedTo), un connecteur d'écosystème est tracé entre les deux fiches :
 * c'est le signature element qui matérialise Garden ⇄ Replay-service.
 */
export default function Projects() {
  const { work, projects } = content;

  return (
    <section
      id="work"
      className="relative border-t border-line px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* En-tête de section */}
        <div className="mb-20 grid gap-8 md:grid-cols-12 md:items-end">
          <p data-reveal className="mono-label md:col-span-3">
            {work.eyebrow}
          </p>
          <div className="md:col-span-9">
            <h2
              data-reveal
              className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.02em]"
            >
              {work.title}
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-2xl text-lg leading-relaxed text-ash"
            >
              {work.intro}
            </p>
          </div>
        </div>

        {/* Fiches projets + connecteurs d'écosystème.
            Tout projet doté de `linkedTo` est rattaché au précédent par un
            connecteur tracé au scroll : Garden → Replay-service → Bot forment
            ainsi un cluster, BTS Tierlist reste détaché. */}
        <div className="flex flex-col gap-20 md:gap-28">
          {projects.map((project) => (
            <div key={project.id} className="flex flex-col">
              {project.linkedTo && (
                <EcosystemConnector label={project.linkLabel} />
              )}
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Connecteur visuel entre deux projets liés. La ligne se trace au scroll
 * (strokeDashoffset animé par Motion via [data-ecosystem-path]).
 */
function EcosystemConnector({ label }: { label?: string }) {
  return (
    <div
      data-ecosystem
      className="relative mb-4 flex items-center justify-center md:mb-6"
    >
      <svg
        width="120"
        height="150"
        viewBox="0 0 120 150"
        fill="none"
        className="overflow-visible"
        aria-hidden
      >
        <defs>
          <linearGradient id="eco" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-iris)" />
            <stop offset="100%" stopColor="var(--color-cyan)" />
          </linearGradient>
        </defs>
        {/* Noeud haut */}
        <circle cx="60" cy="6" r="3" fill="var(--color-iris)" />
        {/* Ligne tracée au scroll */}
        <path
          data-ecosystem-path
          d="M60 6 C60 50, 60 90, 60 144"
          stroke="url(#eco)"
          strokeWidth="1.5"
        />
        {/* Noeud bas */}
        <circle cx="60" cy="144" r="3" fill="var(--color-cyan)" />
      </svg>
      <span className="absolute left-1/2 top-1/2 ml-6 -translate-y-1/2 whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">
        ↳ {label ?? "écosystème lié"}
      </span>
    </div>
  );
}
