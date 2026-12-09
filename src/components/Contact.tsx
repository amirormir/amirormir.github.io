import { content } from "@/data/content";
import { insecable } from "@/lib/typo";
import Icon from "./Icon";
import Pendentif from "./Pendentif";

/**
 * Contact — la prochaine collab commence ici : de grandes lignes cliquables.
 * La signature du bas est le pendentif « IA » en chrome, en grand, celui que
 * la breloque du cordon porte en petit en haut de page.
 */
export default function Contact() {
  const { contact, availability } = content;

  return (
    <section
      id="contact"
      className="section contact"
      tabIndex={-1}
      aria-labelledby="contact-titre"
    >
      <div className="contenu">
        <div className="contact-tete">
          <h2 id="contact-titre" className="contact-titre">
            {insecable(contact.title)}
          </h2>
          <p className="intro">{insecable(contact.intro)}</p>
          <Pendentif mode="signature" className="signature" />
        </div>

        <ul className="contact-liens">
          {contact.links.map((link) => {
            const externe = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(externe
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="label">{link.label}</span>
                  <span className="valeur">{link.value}</span>
                  <Icon name="fleche-diag" />
                </a>
              </li>
            );
          })}
        </ul>

        <a
          className="bouton bouton--plein contact-cv"
          href={availability.cv.href}
          download={availability.cv.fileName}
        >
          {availability.cv.label}
          <Icon name="fleche-bas" />
        </a>
      </div>
    </section>
  );
}
