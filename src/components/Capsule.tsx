import { content } from "@/data/content";
import type { Project } from "@/data/content";
import { insecable } from "@/lib/typo";
import Piece from "./Piece";
import Portant from "./Portant";

/**
 * Capsule — les projets. D'abord le portant (Portant) : les pièces qui
 * pendent, reliées par des cordons qui portent leur vraie interface (route,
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
