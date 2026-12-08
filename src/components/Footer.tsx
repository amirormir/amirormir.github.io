import { content } from "@/data/content";
import { insecable } from "@/lib/typo";
import Icon from "./Icon";

/** Pied de page — l'étiquette tissée cousue au bas du vêtement. */
export default function Footer({ haut = "#drop" }: { haut?: string }) {
  const { footer, identity, site, ui } = content;

  return (
    <footer className="pied">
      <p className="tissee">
        <b>{identity.name}</b>
        <small>
          {insecable(`${footer.note} · © ${site.year}`)}
        </small>
      </p>
      <a className="haut" href={haut}>
        {ui.top}
        <Icon name="fleche-haut" />
      </a>
    </footer>
  );
}
