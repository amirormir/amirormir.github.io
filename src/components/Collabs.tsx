import { content } from "@/data/content";
import { composition, insecable } from "@/lib/typo";
import Icon from "./Icon";
import MotsComposes from "./MotsComposes";

/**
 * Collabs — l'expérience en entreprise, écrite comme des collabs de marque.
 * La règle de couleur à l'état pur : la collab en cours en blanc, l'archive
 * en gris chiné, la prochaine en contour vide.
 */
export default function Collabs() {
  const { experience, identity, availability } = content;
  const { labels, next } = experience;
  const signature = identity.name.split(" ")[0];
  const [avant, apres] = next.title.split("×").map((s) => s.trim());

  return (
    <section
      id="collabs"
      className="section"
      tabIndex={-1}
      aria-labelledby="collabs-titre"
    >
      <div className="contenu">
        <h2 id="collabs-titre" className="titre-section">
          {experience.title}
        </h2>
        <p className="intro">{insecable(experience.intro)}</p>

        <div className="collabs">
          {experience.items.map((item) => {
            const fiche = [
              {
                label: labels.state,
                value: item.current ? labels.current : labels.archive,
                etat: true,
              },
              { label: labels.role, value: item.role },
              { label: labels.location, value: item.location },
              { label: labels.period, value: item.period },
              { label: labels.duration, value: item.duration },
              { label: labels.contract, value: item.contract },
            ];

            return (
              <article
                key={item.id}
                id={item.id}
                className="collab"
                data-etat={item.current ? "en-cours" : "archive"}
                tabIndex={-1}
                aria-labelledby={`${item.id}-titre`}
              >
                <h3 id={`${item.id}-titre`} className="collab-titre">
                  <span>{signature}</span>
                  <span className="fois" aria-hidden="true">
                    ×
                  </span>
                  <span className="sr-only">avec</span>
                  <span>{item.brand}</span>
                </h3>
                <div className="collab-corps">
                  <div>
                    <Entretien lignes={fiche} />
                    <p className="collab-resume">{insecable(item.summary)}</p>
                    <p className="composition">
                      <b>{labels.composition}</b>
                      <MotsComposes>{composition(item.stack)}</MotsComposes>
                    </p>
                  </div>
                  {item.achievements.length > 0 && (
                    <div className="collab-reals">
                      <h4>{labels.achievements}</h4>
                      <ul>
                        {item.achievements.map((a) => (
                          <li key={a}>{insecable(a)}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            );
          })}

          <article className="collab collab--vide" aria-labelledby="prochaine-titre">
            <h3 id="prochaine-titre" className="collab-titre">
              <span>{avant}</span>
              <span className="fois" aria-hidden="true">
                ×
              </span>
              <span className="sr-only">avec</span>
              <span>{apres}</span>
            </h3>
            <p className="collab-prochaine">{insecable(next.label)}</p>
            <Entretien lignes={next.terms} vide />
            <div className="collab-actions">
              <a className="bouton bouton--plein" href="#contact">
                {next.action}
                <Icon name="fleche-droite" />
              </a>
              <a
                className="bouton"
                href={availability.cv.href}
                download={availability.cv.fileName}
              >
                {availability.cv.label}
                <Icon name="fleche-bas" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/**
 * L'étiquette d'entretien d'une collab, tissée : un fait par ligne. Celle de
 * la prochaine collab n'est pas encore cousue, seulement tracée.
 */
function Entretien({
  lignes,
  vide = false,
}: {
  lignes: { label: string; value?: string; etat?: boolean }[];
  vide?: boolean;
}) {
  return (
    <dl className={vide ? "collab-entretien collab-entretien--vide" : "collab-entretien"}>
      {lignes.map(({ label, value, etat }) =>
        value ? (
          <div key={label} className={etat ? "etat" : undefined}>
            <dt>{label}</dt>
            <dd>{insecable(value)}</dd>
          </div>
        ) : null,
      )}
    </dl>
  );
}
