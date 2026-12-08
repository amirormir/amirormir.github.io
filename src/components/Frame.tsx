import { content } from "@/data/content";
import { insecable } from "@/lib/typo";
import Icon from "./Icon";
import Menu, { type MenuLien } from "./Menu";

/**
 * Frame — l'habillage fixe : l'étiquette tissée et la navigation en haut,
 * l'axe des sections sur le bord gauche (repères 00 → 03, rempli au fil de
 * la lecture). Sur une vitrine, la navigation mène d'une pièce à l'autre et
 * ramène à la capsule ; l'axe, propre à l'accueil, disparaît.
 * Composant serveur : tout le texte vient de content.
 */
export default function Frame({ vitrine }: { vitrine?: string }) {
  const { identity, drop, nav, ui, availability, projects, vitrines } = content;
  const libelle = (id: string) => nav.find((n) => n.id === id)?.label ?? id;

  const liens: MenuLien[] = vitrine
    ? [
        { id: "capsule", label: libelle("capsule"), href: "/#capsule", retour: true },
        ...vitrines.flatMap((v) => {
          const p = projects.find((piece) => piece.id === v.project);
          return p
            ? [
                {
                  id: p.id,
                  label: p.name,
                  href: `/projets/${p.id}/`,
                  index: p.index,
                  courant: p.id === vitrine,
                },
              ]
            : [];
        }),
        { id: "contact", label: libelle("contact"), href: "#contact" },
      ]
    : nav.map((item) => ({
        id: item.id,
        label: item.label,
        href: `#${item.id}`,
        index: item.index,
        ancre: true,
      }));

  return (
    <>
      <header className="tete" data-header>
        <a href={vitrine ? "/" : "#drop"} className="tissee">
          <b>{identity.name}</b>
          <small>{insecable(drop.origin)}</small>
        </a>

        <nav className="nav" aria-label={ui.mainNav}>
          <ul>
            {liens.map((lien) => (
              <li key={lien.id}>
                <a
                  href={lien.href}
                  data-nav={lien.ancre ? lien.id : undefined}
                  aria-current={lien.courant ? "page" : undefined}
                >
                  {lien.retour && <Icon name="fleche-gauche" />}
                  {lien.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Menu
          liens={liens}
          labels={{ menu: ui.menu, close: ui.close, mainNav: ui.mainNav }}
          cv={availability.cv}
          name={identity.name}
          origin={drop.origin}
        />
      </header>

      {/* L'axe double la navigation pour la souris ; le lecteur d'écran a déjà
          la navigation principale. */}
      {!vitrine && (
        <div className="axe" aria-hidden="true">
          <div className="axe-plein" data-axe-plein />
          {nav.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="axe-repere"
              data-axe={item.id}
              data-on={i === 0}
              tabIndex={-1}
              style={{ top: `${(i / Math.max(1, nav.length - 1)) * 100}%` }}
            >
              {item.index}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
