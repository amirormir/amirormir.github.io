import { content } from "@/data/content";
import { insecable } from "@/lib/typo";
import CodeBarres from "./CodeBarres";
import HangTag from "./HangTag";
import Icon from "./Icon";
import MotsComposes from "./MotsComposes";
import Pendentif from "./Pendentif";

/** Les pictos d'entretien, imprimés au pied du dos comme sur une vraie étiquette. */
const pictos = [
  "lavage",
  "sans-chlore",
  "sans-sechage",
  "repassage",
  "sans-nettoyage",
] as const;

/**
 * Drop — le hero. Une étiquette cartonnée pend au centre par son cordon,
 * devant « DROP 26 » imprimé ton sur ton ; le pendentif « IA » en chrome est
 * enfilé sur le cordon, juste au-dessus de l'œillet. L'avant porte les faits de
 * l'alternance, la souche noire est le CV. La capsule est listée en bas à
 * gauche ; en bas à droite, la dernière collab (blanche si elle est en cours,
 * gris chiné sinon) et l'emplacement vide de la prochaine.
 */
export default function Drop() {
  const { identity, availability, drop, about, projects, experience, ui } =
    content;
  const [prenom, ...reste] = identity.name.split(" ");
  // La collab en cours, sinon la plus récente : la liste va du présent au passé.
  const collab =
    experience.items.find((item) => item.current) ?? experience.items[0];

  const soin = [
    { label: drop.care.duration, value: insecable(availability.duration) },
    { label: drop.care.rhythm, value: insecable(availability.rhythm) },
    { label: drop.care.school, value: insecable(availability.school) },
    { label: drop.care.stack, value: insecable(availability.stack) },
    { label: drop.care.start, value: availability.start, fort: true },
  ];

  const code = (
    <div className="code-barres">
      <CodeBarres />
      <small>
        {[drop.edition, ...drop.code].map((ligne) => (
          <span key={ligne} className="block">
            {ligne}
          </span>
        ))}
      </small>
    </div>
  );

  const souche = (
    <a
      className="souche"
      href={availability.cv.href}
      download={availability.cv.fileName}
    >
      <b>
        {availability.cv.label}
        <Icon name="fleche-bas" />
      </b>
      <small>{insecable(drop.stubNote)}</small>
    </a>
  );

  const avant = (
    <>
      <span className="oeillet" aria-hidden="true" />
      <h1 id="drop-nom" className="nom">
        <span>{prenom}</span> <span>{reste.join(" ")}</span>
      </h1>
      <p className="role">
        <MotsComposes>{insecable(identity.role)}</MotsComposes>{" "}
        <span className="role-statut">
          en {availability.status.toLowerCase()}
        </span>
      </p>
      <div className="filet" aria-hidden="true" />
      <dl className="entretien">
        {soin.map((ligne) => (
          <div key={ligne.label} className="contents">
            <dt>{ligne.label}</dt>
            <dd className={ligne.fort ? "fort" : undefined}>{ligne.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );

  const dos = (
    <>
      <span className="oeillet" aria-hidden="true" />
      <p className="dos-phrase">{insecable(about.statement)}</p>
      <div className="dos-texte">
        {about.paragraphs.map((p) => (
          <p key={p}>{insecable(p)}</p>
        ))}
      </div>
      <p className="dos-focus">
        <b>{about.focus.label}</b>
        {insecable(about.focus.value)}
      </p>
      <div className="soin-pictos" aria-hidden="true">
        {pictos.map((nom) => (
          <Icon key={nom} name={nom} />
        ))}
      </div>
    </>
  );

  return (
    <section
      id="drop"
      className="drop"
      tabIndex={-1}
      aria-labelledby="drop-nom"
    >
      <p className="drop-print" aria-hidden="true">
        {drop.print}
      </p>

      <HangTag
        attache={
          <>
            <svg
              className="cordon"
              viewBox="0 0 120 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M36 0C40 38 54 72 60 100" stroke="#d4d4cf" />
              <path d="M84 0C80 38 66 72 60 100" stroke="#b9b9b3" />
            </svg>
            {/* Dans l'étiquette, elle écoute déjà quand l'étiquette est accrochée. */}
            <Pendentif mode="breloque" className="breloque" />
          </>
        }
        front={avant}
        back={dos}
        code={code}
        stub={souche}
        labels={drop.flip}
      />

      <div className="drop-coins">
        <nav className="capsule-index" aria-label={ui.capsuleNav}>
          <ol>
            {projects.map((p) => (
              <li key={p.id} className={p.horsSerie ? "hors-serie" : undefined}>
                <a href={`#${p.id}`}>
                  <span className="idx">{p.index}</span>
                  <span className="nom-piece">{p.name}</span>
                </a>
              </li>
            ))}
          </ol>
          <a className="legende-lien" href="#capsule">
            {drop.capsule}
            <Icon name="fleche-bas" />
          </a>
        </nav>

        {collab && (
          <div
            className="coin-collab"
            data-etat={collab.current ? "en-cours" : "archive"}
          >
            <p className="collab-nom">
              {prenom} <span aria-hidden="true">×</span>
              <span className="sr-only">avec</span> {collab.brand}
            </p>
            <p className="collab-detail">
              {insecable(
                [collab.since ?? collab.period, collab.topic]
                  .filter(Boolean)
                  .join(" · ")
              )}
            </p>
            <a className="prochaine" href="#contact">
              <span>{insecable(drop.next.lead)}</span>{" "}
              <span>
                {drop.next.slot}
                <Icon name="fleche-droite" />
              </span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
