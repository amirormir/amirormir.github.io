import { content } from "@/data/content";

/** À propos — grande déclaration, bio en colonnes, faits en monospace. */
export default function About() {
  const { about } = content;

  return (
    <section
      id="about"
      className="relative border-t border-line px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto grid max-w-[1400px] gap-14 md:grid-cols-12">
        {/* Eyebrow */}
        <div className="md:col-span-3">
          <p data-reveal className="mono-label sticky top-28">
            {about.eyebrow}
          </p>
        </div>

        <div className="md:col-span-9">
          {/* Déclaration */}
          <h2
            data-reveal
            className="max-w-4xl font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.02em]"
          >
            {about.statement}
          </h2>

          {/* Paragraphes */}
          <div className="mt-12 grid gap-6 md:max-w-2xl">
            {about.paragraphs.map((p, i) => (
              <p key={i} data-reveal className="text-lg leading-relaxed text-ash">
                {p}
              </p>
            ))}
          </div>

          {/* Faits */}
          <dl
            data-reveal
            className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-10 sm:grid-cols-4"
          >
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="mono-label mb-2">{fact.label}</dt>
                <dd className="text-sm leading-snug text-mist">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
