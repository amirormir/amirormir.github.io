import { content } from "@/data/content";

/**
 * Hero — PORTFOLIO en mot-titre géant (à la place de l'accroche), encadré par
 * le statut au-dessus et le rôle/intro en dessous. Reveals en opacité (robustes).
 * Le mot est dimensionné en `cqw` (% de la largeur du conteneur) pour remplir
 * la largeur sans déborder, quelle que soit la taille d'écran.
 */
export default function Hero() {
  const { identity, availability } = content;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24 pb-12 md:px-10"
    >
      {/* Auras de fond (dégradé signature, très diffus) */}
      <div
        className="aura left-[-10%] top-[12%] h-[42vw] w-[42vw]"
        data-parallax="0.08"
        aria-hidden
      />
      <div
        className="aura right-[-8%] bottom-[6%] h-[34vw] w-[34vw] opacity-30"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in oklab, var(--color-cyan) 55%, transparent) 0%, transparent 70%)",
        }}
        data-parallax="0.12"
        aria-hidden
      />

      <div className="@container mx-auto w-full max-w-[1400px]">
        {/* Bandeau « recherche alternance » — l'info que les recruteurs
            cherchent en premier, avec le CV à portée de clic. */}
        <div data-reveal className="mb-8">
          <div className="flex flex-col gap-4 rounded-xl border border-line-strong bg-raise/70 px-4 py-4 md:flex-row md:items-center md:justify-between md:gap-6 md:px-6">
            <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:gap-4">
              {/* Pastille « live » + statut */}
              <span className="flex shrink-0 items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-cyan)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-cyan)]" />
                </span>
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-[var(--color-cyan)]">
                  {availability.status}
                </span>
              </span>

              <span
                aria-hidden
                className="hidden h-4 w-px shrink-0 bg-line-strong md:block"
              />

              <p className="text-[0.95rem] leading-snug text-mist">
                <span className="font-medium text-white">
                  {availability.role}
                </span>
                <span className="text-faint"> · </span>
                {availability.duration}
                <span className="text-faint"> · </span>
                {availability.start}
              </p>
            </div>

            {/* Téléchargement du CV */}
            <a
              href={availability.cv.href}
              download={availability.cv.fileName}
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[var(--color-iris)] to-[var(--color-cyan)] px-5 py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink transition-opacity duration-300 hover:opacity-85"
            >
              {availability.cv.label}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </div>

          {/* Détail secondaire : rythme d'alternance + formation */}
          <p className="mt-3 font-mono text-[0.68rem] leading-relaxed tracking-[0.12em] text-faint">
            {availability.rhythm}
            <span className="hidden md:inline"> · </span>
            <br className="md:hidden" />
            {availability.school}
          </p>
        </div>

        {/* PORTFOLIO — mot-titre géant, sur quasi toute la largeur */}
        <h1 data-reveal>
          <span className="block select-none font-display text-[min(18cqw,34vh)] font-semibold uppercase leading-[0.82] tracking-[-0.04em] text-white">
            Portfolio
          </span>
        </h1>

        {/* Rôle + intro */}
        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <p
            data-reveal
            className="font-mono text-xs uppercase tracking-[0.22em] text-ash md:col-span-4"
          >
            {identity.name}
            <br />
            <span className="text-faint">{identity.role}</span>
          </p>
          <p
            data-reveal
            className="max-w-xl text-lg leading-relaxed text-ash md:col-span-7 md:col-start-6"
          >
            {identity.intro}
          </p>
        </div>
      </div>
    </section>
  );
}
