import Image from "next/image";
import { content } from "@/data/content";
import type { Project, Vitrine as VitrineData } from "@/data/content";
import { composition, insecable } from "@/lib/typo";
import Ecran from "./Ecran";
import Icon from "./Icon";
import MotsComposes from "./MotsComposes";

/** Où mène une pièce : sa vitrine si elle en a une, sinon sa place dans la capsule. */
export function adressePiece(id: string) {
  return content.vitrines.some((v) => v.project === id)
    ? `/projets/${id}/`
    : `/#${id}`;
}

/** Les liens réels d'une pièce avec les autres, dans les deux sens. */
function interfacesDe(project: Project, projects: Project[]) {
  const parId = new Map(projects.map((p) => [p.id, p]));
  const cible = project.connection && parId.get(project.connection.to);
  const sortant =
    project.connection && cible ? [{ piece: cible, ...project.connection }] : [];
  const entrants = projects.flatMap((p) =>
    p.connection?.to === project.id ? [{ piece: p, ...p.connection }] : []
  );
  return [...sortant, ...entrants];
}

/**
 * Vitrine — une pièce de la capsule, ouverte. Le sachet est déchiré à son
 * pointillé et le produit en sort, filmé sur une vraie session ; à côté,
 * l'étiquette de la pièce et sa preuve d'usage. Puis les looks, l'étiquette
 * d'entretien dépliée, et la suite.
 */
export default function Vitrine({ vitrine }: { vitrine: VitrineData }) {
  const { projects, work, vitrine: labels, vitrines } = content;
  const project = projects.find((p) => p.id === vitrine.project);
  if (!project) return null;
  const interfaces = interfacesDe(project, projects);
  const autre = vitrines.find((v) => v.project !== vitrine.project);
  const autrePiece = autre && projects.find((p) => p.id === autre.project);
  const ecran = { pause: labels.pause, play: labels.play };

  return (
    <>
      <section
        id="vitrine"
        className="vitrine"
        tabIndex={-1}
        aria-labelledby="vitrine-nom"
      >
        <div className="scene" data-ecran={vitrine.screen.kind}>
          <SachetOuvert vitrine={vitrine} name={project.name} labels={ecran} />
        </div>

        <div className="vitrine-fiche">
          <div className="tag-piece tag-vitrine sur-clair">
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
            <h1 id="vitrine-nom" className="piece-nom vitrine-nom">
              {project.name}
            </h1>
            <p className="drop-ligne">
              <span>{project.index}</span>
              <span>{insecable(`${project.kind} · ${project.year}`)}</span>
            </p>
            <p className="piece-tagline">{insecable(project.tagline)}</p>

            <dl className="piece-soin">
              {project.status && (
                <div>
                  <dt>{work.labels.status}</dt>
                  <dd>{insecable(project.status)}</dd>
                </div>
              )}
              <div>
                <dt>{labels.sample}</dt>
                <dd>{insecable(vitrine.sample)}</dd>
              </div>
              {interfaces.length > 0 && (
                <div>
                  <dt>{work.labels.linked}</dt>
                  <dd>
                    {interfaces.map((l) => (
                      <span key={l.piece.id} className="relie">
                        {l.piece.name}&nbsp;· <code>{l.via}</code>
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="vitrine-preuve" role="group" aria-label={labels.proof}>
            <dl className="suivi">
              {vitrine.proof.map((fait) => (
                <div key={fait.label}>
                  <dt>{fait.label}</dt>
                  <dd>
                    <b>{insecable(fait.value)}</b>
                    <span>{insecable(fait.detail)}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Toujours sous la preuve ; au téléphone, l'étiquette passe dessous. */}
        <a className="bouton bouton--plein vitrine-action" href={vitrine.action.href}>
          {vitrine.action.label}
          <Icon
            name={vitrine.action.href.startsWith("#") ? "fleche-bas" : "fleche-droite"}
          />
        </a>
      </section>

      {vitrine.looks.length > 0 && (
        <section
          id="looks"
          className="section"
          tabIndex={-1}
          aria-labelledby="looks-titre"
        >
          <div className="contenu">
            <h2 id="looks-titre" className="titre-section">
              {labels.looks}
            </h2>
            {vitrine.looks.map((look, i) => (
              <article
                key={look.video}
                className="look"
                data-ecran={vitrine.screen.kind}
                data-sens={i % 2 === 1 ? "inverse" : undefined}
                aria-labelledby={`look-${i}`}
              >
                <div className="look-media">
                  <Ecran
                    media={look}
                    kind={vitrine.screen.kind}
                    address={vitrine.screen.address}
                    labels={ecran}
                  />
                </div>
                <div className="look-texte">
                  <h3 id={`look-${i}`} className="look-nom">
                    {look.name}
                  </h3>
                  <p className="look-legende">{insecable(look.caption)}</p>
                  <p className="look-donnees">{insecable(vitrine.data)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section
        id="entretien"
        className="section"
        tabIndex={-1}
        aria-labelledby="entretien-titre"
      >
        <div className="contenu">
          <h2 id="entretien-titre" className="titre-section">
            {labels.care}
          </h2>
          <div className="cousu-intro">
            {project.description.map((p) => (
              <p key={p}>{insecable(p)}</p>
            ))}
          </div>

          <div className="cousu">
            <div className="cousu-fiche">
              <h3 className="cousu-titre">{labels.composition}</h3>
              <p className="cousu-composition">
                <MotsComposes>{composition(project.stack)}</MotsComposes>
              </p>

              {interfaces.length > 0 && (
                <>
                  <h3 className="cousu-titre">{labels.interfaces}</h3>
                  <ul className="cousu-interfaces">
                    {interfaces.map((l) => (
                      <li key={l.piece.id}>
                        <p>
                          <a href={adressePiece(l.piece.id)}>{l.piece.name}</a>
                          &nbsp;· <code>{l.via}</code>
                        </p>
                        <p>{insecable(l.label)}</p>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {project.links.length > 0 && (
                <>
                  <h3 className="cousu-titre">{labels.sources}</h3>
                  <ul className="piece-liens">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {insecable(link.label)}
                          <Icon name="fleche-diag" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <dl className="coutures">
              {(vitrine.care ?? project.highlights).map((h) => (
                <div key={h.title}>
                  <dt>{insecable(h.title)}</dt>
                  <dd>{insecable(h.detail)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <nav className="suite" aria-label={labels.next}>
        <div className="suite-contenu">
          {autre && autrePiece && (
            <a className="suite-piece" href={`/projets/${autrePiece.id}/`}>
              <span className="tag-piece sur-clair">
                <span className="oeillet" aria-hidden="true" />
                <span className="piece-nom suite-nom">{autrePiece.name}</span>
                <span className="drop-ligne">
                  <span>{autrePiece.index}</span>
                  <span>{insecable(`${autrePiece.kind} · ${autrePiece.year}`)}</span>
                </span>
                <span className="piece-tagline">{insecable(autrePiece.tagline)}</span>
                <span className="suite-action">
                  {autre.cta}
                  <Icon name="fleche-droite" />
                </span>
              </span>
            </a>
          )}
          <a className="suite-retour" href="/#capsule">
            <Icon name="fleche-gauche" />
            {labels.back}
          </a>
        </div>
      </nav>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Le sachet ouvert                                                           */
/* -------------------------------------------------------------------------- */

/**
 * La scène, sur une grille de 600 de large : le dos du sachet (et sa tête
 * arrachée, qui pend à 17°), l'écran qui sort de l'ouverture, puis la face
 * avant, déchirée au pointillé. Même dessin que le sachet scellé de la
 * capsule : dents de 16, soudures, plis, encoche de déchirure.
 */
const SCENES = {
  telephone: { h: 760, dos: 292, face: 456 },
  navigateur: { h: 572, dos: 150, face: 268 },
} as const;

/** Les accrocs du bord déchiré à la main, un tous les 25. */
const ACCROCS = [
  0, 2.5, -1.5, 3, 0.5, -2.5, 1.5, 3.5, -1, 2, 0, -3, 1.5, 0.5, -2, 3, 2, -1,
  1.5, -2.5, 0.5, 3, -1.5, 0, 2,
];
const accrocs = (y: number, xs: number[]) =>
  xs.map((x, i) => `L${x} ${y + ACCROCS[i % ACCROCS.length]}`).join("");
const pas = (de: number, a: number, p: number) =>
  Array.from({ length: Math.floor((a - de) / p) + 1 }, (_, i) => de + i * p);

function geometrie(kind: keyof typeof SCENES) {
  const { h, dos, face } = SCENES[kind];
  const bas = h - 4;
  // Les dents du bas de la face, de droite à gauche.
  const n = 38;
  const p = 600 / n;
  const dents = Array.from({ length: n }, (_, i) =>
    `L${600 - i * p - p / 2} ${bas}L${600 - (i + 1) * p} ${bas - 6}`
  ).join("");
  // La tête : une bande de 340 × 70 dessinée autour de son coin bas-droit.
  const nt = 21;
  const pt = 340 / nt;
  const dentsTete = Array.from({ length: nt }, (_, i) =>
    `L${-340 + i * pt + pt / 2} -70L${-340 + (i + 1) * pt} -64`
  ).join("");

  return {
    h,
    dos: `M20 ${dos}${accrocs(dos, pas(45, 545, 25))}L568 ${dos}L580 ${dos + 8}V${bas}H20Z`,
    tete: {
      x: 578,
      y: dos + 22,
      corps: `M-340 -64${dentsTete}V-8L-12 0${accrocs(0, pas(37, 337, 25).map((x) => -x))}L-340 0Z`,
      plis: pas(-336, -4, 8).map((x) => `M${x} -56V-30`).join(""),
      soudure: "M-340 -22H0",
    },
    face: `M0 ${face}${accrocs(face, pas(25, 575, 25))}L588 ${face}L600 ${face + 8}V${bas - 6}${dents}Z`,
    plis: pas(8, 592, 8).map((x) => `M${x} ${bas - 40}V${bas - 14}`).join(""),
    soudure: `M0 ${bas - 48}H600`,
    print: face + 168,
  };
}

function SachetOuvert({
  vitrine,
  name,
  labels,
}: {
  vitrine: VitrineData;
  name: string;
  labels: { pause: string; play: string };
}) {
  const kind = vitrine.screen.kind;
  const g = geometrie(kind);
  const bord = (SCENES[kind].face / g.h) * 100;

  return (
    <div className="sachet-ouvert">
      <svg
        className="sachet-trace ouvert-dos"
        viewBox={`0 0 600 ${g.h}`}
        aria-hidden="true"
        focusable="false"
      >
        <path className="sachet-fond" d={g.dos} />
        <g transform={`translate(${g.tete.x} ${g.tete.y}) rotate(17)`}>
          <path className="sachet-corps" d={g.tete.corps} />
          <path className="sachet-plis" d={g.tete.plis} />
          <path className="sachet-soudures" d={g.tete.soudure} />
        </g>
      </svg>

      <Ecran
        media={vitrine.screen}
        kind={kind}
        address={vitrine.screen.address}
        labels={labels}
      />

      <svg
        className="sachet-trace ouvert-face"
        viewBox={`0 0 600 ${g.h}`}
        aria-hidden="true"
        focusable="false"
      >
        <path className="sachet-corps" d={g.face} />
        <text className="ouvert-print" x="300" y={g.print} textAnchor="middle">
          {name}
        </text>
        <path className="sachet-plis" d={g.plis} />
        <path className="sachet-soudures" d={g.soudure} />
      </svg>
      <span className="ouvert-bord" style={{ top: `${bord}%` }} data-bord />

      <div className="sachet-sticker ouvert-sticker">
        <b>{vitrine.sticker.title}</b>
        <p>{insecable(vitrine.sticker.note)}</p>
      </div>
    </div>
  );
}
