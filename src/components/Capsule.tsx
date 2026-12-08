import { content } from "@/data/content";
import type { Content, Project } from "@/data/content";
import { insecable } from "@/lib/typo";
import Piece, { isLive } from "./Piece";

/**
 * Capsule — les projets. D'abord le portant : les pièces pendues côte à
 * côte, reliées par des cordons qui portent leur vraie interface (route,
 * base partagée…). Puis chaque pièce en lookbook, et le hors-série à part.
 */
export default function Capsule() {
  const { work, projects, vitrines } = content;
  const parId = new Map(projects.map((p) => [p.id, p]));
  const chaine = work.thread
    .map((id) => parId.get(id))
    .filter((p): p is Project => Boolean(p));
  const pieces = projects.filter((p) => !p.horsSerie);
  const horsSerie = projects.filter((p) => p.horsSerie);
  const cible = (p: Project) =>
    p.connection ? parId.get(p.connection.to) : undefined;
  const vitrine = (p: Project) => vitrines.find((v) => v.project === p.id);

  return (
    <section
      id="capsule"
      className="section"
      tabIndex={-1}
      aria-labelledby="capsule-titre"
    >
      <div className="contenu">
        <h2 id="capsule-titre" className="titre-section">
          {work.title}
        </h2>
        <p className="intro">{insecable(work.intro)}</p>

        <Portant chaine={chaine} work={work} />

        {pieces.map((p, i) => (
          <Piece
            key={p.id}
            project={p}
            target={cible(p)}
            vitrine={vitrine(p)}
            labels={work.labels}
            reverse={i % 2 === 1}
          />
        ))}

        {horsSerie.length > 0 && (
          <div className="bloc-hors-serie">
            <h3 className="titre-hors-serie">{work.horsSerie}</h3>
            {horsSerie.map((p) => (
              <Piece
                key={p.id}
                project={p}
                target={cible(p)}
                labels={work.labels}
                level={4}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/** Le lien réel entre deux pièces voisines du portant, s'il existe. */
function lienEntre(a: Project, b: Project) {
  if (a.connection?.to === b.id) return a.connection;
  if (b.connection?.to === a.id) return b.connection;
  return undefined;
}

/** Le portant : les pièces pendues, et le fil qui les tient ensemble. */
function Portant({ chaine, work }: { chaine: Project[]; work: Content["work"] }) {
  return (
    <figure className="portant" data-fil>
      <ol className="fil-chaine">
        {chaine.map((p, i) => {
          const suivante = chaine[i + 1];
          const lien = suivante ? lienEntre(p, suivante) : undefined;
          return (
            <li key={p.id} className="fil-maillon">
              <a className="mini-tag" href={`#${p.id}`} data-live={isLive(p)}>
                <span className="oeillet" aria-hidden="true" />
                <span className="mini-idx">{p.index}</span>
                <span className="mini-nom">{p.name}</span>
                <span className="mini-kind">{insecable(p.kind)}</span>
              </a>
              {lien && suivante && (
                <p className="lien">
                  <svg
                    className="lien-cordon lien-cordon--v"
                    viewBox="0 0 40 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M8 0C34 28 34 72 8 100" pathLength={1} data-fil-trait />
                  </svg>
                  <svg
                    className="lien-cordon lien-cordon--h"
                    viewBox="0 0 100 40"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M0 6C30 36 70 36 100 6" pathLength={1} data-fil-trait />
                  </svg>
                  <span className="sr-only">
                    {work.labels.linked} {suivante.name} :{" "}
                  </span>
                  <code className="lien-via" data-fil-label>
                    {lien.via}
                  </code>
                  <span className="lien-label" data-fil-label>
                    {insecable(lien.label)}
                  </span>
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <figcaption>{work.threadTitle}</figcaption>
    </figure>
  );
}
