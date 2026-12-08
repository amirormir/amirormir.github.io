import Image from "next/image";
import type { Content, Project, ProjectMedia, Vitrine } from "@/data/content";
import { composition, insecable } from "@/lib/typo";
import Icon from "./Icon";
import MotsComposes from "./MotsComposes";

/** Règle de couleur : une pièce en production s'imprime en blanc pur. */
export function isLive(project: Project) {
  return /production/i.test(project.status);
}

/**
 * Piece — une pièce de la capsule, présentée comme dans un lookbook :
 * son étiquette (nom, accroche, composition, statut, liens), l'étiquette
 * d'entretien pliée dessous (description + points forts), et le visuel :
 * captures, patron dessiné ou sachet scellé.
 */
export default function Piece({
  project,
  target,
  vitrine,
  labels,
  reverse = false,
  level = 3,
}: {
  project: Project;
  /** La pièce à laquelle celle-ci est reliée, si elle existe. */
  target?: Project;
  /** La vitrine de la pièce, si elle a une page à elle. */
  vitrine?: Vitrine;
  labels: Content["work"]["labels"];
  reverse?: boolean;
  level?: 3 | 4;
}) {
  const Titre = level === 4 ? "h4" : "h3";
  const titreId = `${project.id}-nom`;

  return (
    <article
      id={project.id}
      className="piece"
      data-sens={reverse ? "inverse" : undefined}
      tabIndex={-1}
      aria-labelledby={titreId}
    >
      <div className="piece-etiquette">
        <div
          className="tag-piece sur-clair"
          data-live={isLive(project)}
        >
          <span className="oeillet" aria-hidden="true" />
          {project.logo && (
            <Image
              className="tag-logo"
              data-inverse={project.logoInvert || undefined}
              src={project.logo}
              alt=""
              width={project.logoWidth ?? 64}
              height={project.logoHeight ?? 64}
            />
          )}
          <Titre id={titreId} className="piece-nom">
            {project.name}
          </Titre>
          <p className="drop-ligne">
            <span>{project.index}</span>
            <span>{insecable(`${project.kind} · ${project.year}`)}</span>
          </p>
          <p className="piece-tagline">{insecable(project.tagline)}</p>

          <dl className="piece-soin">
            <div>
              <dt>{labels.composition}</dt>
              <dd>
                <MotsComposes>{composition(project.stack)}</MotsComposes>
              </dd>
            </div>
            {project.status && (
              <div>
                <dt>{labels.status}</dt>
                <dd>{insecable(project.status)}</dd>
              </div>
            )}
            {project.connection && target && (
              <div>
                <dt>{labels.linked}</dt>
                <dd>
                  <a href={`#${target.id}`}>{target.name}</a>&nbsp;·{" "}
                  <code>{project.connection.via}</code>
                </dd>
              </div>
            )}
          </dl>

          {(vitrine || project.links.length > 0) && (
            <ul className="piece-liens">
              {vitrine && (
                <li>
                  <a href={`/projets/${project.id}/`}>
                    {insecable(vitrine.cta)}
                    <Icon name="fleche-droite" />
                  </a>
                </li>
              )}
              {project.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {insecable(link.label)}
                    <Icon name="fleche-diag" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <details className="entretien-plie">
          <summary>
            {labels.care}
            <Icon name="plus" />
          </summary>
          <div className="entretien-contenu">
            {project.description.map((p) => (
              <p key={p}>{insecable(p)}</p>
            ))}
            <dl>
              {project.highlights.map((h) => (
                <div key={h.title}>
                  <dt>{insecable(h.title)}</dt>
                  <dd>{insecable(h.detail)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
      </div>

      <div className="piece-visuel">
        {project.media && project.media.length > 0 ? (
          <Galerie media={project.media} />
        ) : project.spec ? (
          <Patron spec={project.spec} />
        ) : project.sealed ? (
          <Sachet sealed={project.sealed} name={project.name} />
        ) : null}
      </div>
    </article>
  );
}

/** Les captures, en gris tant qu'on ne les regarde pas. */
function Galerie({ media }: { media: ProjectMedia[] }) {
  // Les petites captures (Discord) restent à leur taille réelle, côte à côte.
  const petites = media.every((m) => m.width < 800);

  return (
    <div className={`galerie ${petites ? "galerie--duo" : "galerie--decale"}`}>
      {media.map((m) => (
        <figure key={m.src} className="regard" data-regard>
          <div
            className="regard-cadre"
            style={petites ? { maxWidth: m.width } : undefined}
          >
            <Image
              src={m.src}
              alt={m.alt}
              width={m.width}
              height={m.height}
              sizes="(min-width: 1024px) 56vw, 92vw"
            />
          </div>
          <figcaption>
            <span>{insecable(m.caption)}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Le patron : la fiche technique dessinée d'une pièce sans capture. */
function Patron({ spec }: { spec: NonNullable<Project["spec"]> }) {
  return (
    <div className="patron">
      <ol className="patron-flux">
        <li className="patron-etape patron-etape--entree">{spec.input}</li>
        {spec.steps.map((etape) => (
          <li key={etape} className="patron-etape">
            {insecable(etape)}
          </li>
        ))}
        <li className="patron-etape patron-etape--sortie">{insecable(spec.output)}</li>
      </ol>

      {/* Un exemple dessiné (partie fictive) : la sortie est dite au-dessus. */}
      <div className="patron-gabarit" aria-hidden="true">
        <p className="patron-legende">{insecable(spec.caption)}</p>
        <table>
          <thead>
            <tr>
              <td />
              {spec.columns.map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {spec.sample.flatMap(({ team, rows }) =>
              rows.map((cells, i) => (
                <tr key={`${team}-${i}`} data-camp={team.toLowerCase()}>
                  <th>{team}</th>
                  {cells.map((cell, j) => (
                    <td key={spec.columns[j]}>{cell}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Le sachet, dessiné au trait sur une grille de 400 × 500 : bords dentelés
 * des soudures, plis de scellage, encoche et ligne de déchirure. Le nom y est
 * imprimé ton sur ton, comme « DROP 26 » derrière l'étiquette du hero.
 */
const SACHET = (() => {
  const pas = 16;
  const dents = Array.from({ length: 400 / pas }, (_, i) => i);
  const haut = dents.map((i) => `L${i * pas + pas / 2} 0L${(i + 1) * pas} 6`);
  const bas = dents.map(
    (i) => `L${400 - i * pas - pas / 2} 500L${400 - (i + 1) * pas} 494`
  );
  const plis = Array.from({ length: 49 }, (_, i) => (i + 1) * 8).map(
    (x) => `M${x} 14V40M${x} 460V486`
  );
  return {
    contour: `M0 6${haut.join("")}V62L388 70L400 78V494${bas.join("")}Z`,
    plis: plis.join(""),
    soudures: "M0 48H400M0 452H400",
    dechirure: "M0 70H380",
  };
})();

/** Le sachet scellé : la pièce est privée, on n'en montre pas l'intérieur. */
function Sachet({
  sealed,
  name,
}: {
  sealed: NonNullable<Project["sealed"]>;
  name: string;
}) {
  return (
    <div className="sachet">
      <svg
        className="sachet-trace"
        viewBox="0 0 400 500"
        aria-hidden="true"
        focusable="false"
      >
        <path className="sachet-corps" d={SACHET.contour} />
        <text className="sachet-print" x="200" y="166" textAnchor="middle">
          {name}
        </text>
        <path className="sachet-plis" d={SACHET.plis} />
        <path className="sachet-soudures" d={SACHET.soudures} />
        <path className="sachet-dechirure" d={SACHET.dechirure} />
      </svg>
      <div className="sachet-sticker">
        <b>{sealed.title}</b>
        <p>{insecable(sealed.note)}</p>
      </div>
    </div>
  );
}
