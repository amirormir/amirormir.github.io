import { content } from "@/data/content";

/**
 * Frame — l'habillage fixe « atlas » : barre de navigation en haut,
 * barre de progression de scroll, et annotations d'angle en monospace.
 * Composant serveur (statique) : aucun texte en dur, tout vient de content.
 */
export default function Frame() {
  const { identity, nav, site } = content;

  return (
    <>
      {/* Barre de progression de lecture */}
      <div className="fixed inset-x-0 top-0 z-50 h-px bg-line">
        <div
          data-progress
          className="h-full origin-left bg-gradient-to-r from-[var(--color-iris)] to-[var(--color-cyan)]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Barre de navigation */}
      <header className="fixed inset-x-0 top-0 z-40">
        <nav
          aria-label="Navigation principale"
          className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10"
        >
          <a
            href="#hero"
            className="shrink-0 font-mono text-xs tracking-[0.2em] text-mist transition-colors hover:text-white"
          >
            {identity.name.toUpperCase()}
            {/* Le rôle passe à la trappe sous lg : la navigation compte cinq
                entrées et doit rester sur une seule ligne. */}
            <span className="hidden text-faint lg:inline"> / {identity.role}</span>
          </a>

          <ul className="hidden items-center gap-5 md:flex lg:gap-7">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="group flex items-center gap-1.5 font-mono text-[0.7rem] tracking-[0.18em] text-ash transition-colors hover:text-mist"
                >
                  <span className="hidden text-faint group-hover:text-[var(--color-iris)] lg:inline">
                    {item.index}
                  </span>
                  <span className="uppercase">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <span className="font-mono text-[0.7rem] tracking-[0.18em] text-faint">
            ©&nbsp;{site.year}
          </span>
        </nav>
      </header>

      {/* Annotation d'angle en bas à droite (signature « atlas ») */}
      <div className="pointer-events-none fixed bottom-5 right-6 z-40 hidden font-mono text-[0.65rem] tracking-[0.2em] text-faint md:block">
        43.6°N · 03.9°E
      </div>
    </>
  );
}
