import { content } from "@/data/content";
import { insecable } from "@/lib/typo";
import Icon from "./Icon";

/** Contact — la prochaine collab commence ici : de grandes lignes cliquables. */
export default function Contact() {
  const { contact, availability } = content;

  return (
    <section
      id="contact"
      className="section contact"
      tabIndex={-1}
      aria-labelledby="contact-titre"
    >
      <p className="contact-print" aria-hidden="true">
        {contact.print}
      </p>
      <div className="contenu">
        <h2 id="contact-titre" className="contact-titre">
          {insecable(contact.title)}
        </h2>
        <p className="intro">{insecable(contact.intro)}</p>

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
