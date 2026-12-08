import { content } from "@/data/content";
import { insecable } from "@/lib/typo";
import Menu from "./Menu";

/**
 * Frame — l'habillage fixe : l'étiquette tissée et la navigation en haut,
 * l'axe des sections sur le bord gauche (repères 00 → 03, rempli au fil de
 * la lecture). Composant serveur : tout le texte vient de content.
 */
export default function Frame() {
  const { identity, drop, nav, ui, availability } = content;

  return (
    <>
      <header className="tete" data-header>
        <a href="#drop" className="tissee">
          <b>{identity.name}</b>
          <small>{insecable(drop.origin)}</small>
        </a>

        <nav className="nav" aria-label={ui.mainNav}>
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} data-nav={item.id}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Menu
          nav={nav}
          labels={{ menu: ui.menu, close: ui.close, mainNav: ui.mainNav }}
          cv={availability.cv}
          name={identity.name}
          origin={drop.origin}
        />
      </header>

      {/* L'axe double la navigation pour la souris ; le lecteur d'écran a déjà
          la navigation principale. */}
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
    </>
  );
}
