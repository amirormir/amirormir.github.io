import { content } from "@/data/content";

/** Contact — invite + liens cliquables en grandes lignes (pas de formulaire). */
export default function Contact() {
  const { contact } = content;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line px-6 py-28 md:px-10 md:py-44"
    >
      {/* Aura signature en fond */}
      <div
        className="aura left-1/2 top-1/3 h-[40vw] w-[40vw] -translate-x-1/2 opacity-25"
        data-parallax="0.1"
        aria-hidden
      />

      <div className="mx-auto max-w-[1400px]">
        <p data-reveal className="mono-label mb-8">
          {contact.eyebrow}
        </p>

        <h2
          data-reveal
          className="max-w-4xl font-display text-[clamp(2.6rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
        >
          <span className="text-gradient">{contact.title}</span>
        </h2>

        <p
          data-reveal
          className="mt-8 max-w-xl text-lg leading-relaxed text-ash"
        >
          {contact.intro}
        </p>

        {/* Liens */}
        <ul className="mt-16 border-t border-line">
          {contact.links.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <li key={link.label} data-reveal>
                <a
                  href={link.href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="hair-hover group flex items-center justify-between gap-6 border-b border-line py-6 transition-colors"
                >
                  <span className="flex items-baseline gap-4 md:gap-8">
                    <span className="w-20 shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint group-hover:text-[var(--color-iris)] md:w-28">
                      {link.label}
                    </span>
                    <span className="font-display text-2xl tracking-[-0.01em] text-mist transition-colors group-hover:text-white md:text-4xl">
                      {link.value}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="font-mono text-ash transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[var(--color-cyan)]"
                  >
                    ↗
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
