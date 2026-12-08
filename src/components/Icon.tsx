/**
 * Icon — les quelques pictos du site, dessinés à la main dans un seul trait
 * (1,75 px, bouts carrés). Décoratifs : le texte voisin porte le sens.
 */
const paths = {
  "fleche-bas": "M12 4v15M5.5 12.5 12 19l6.5-6.5",
  "fleche-haut": "M12 20V5M5.5 11.5 12 5l6.5 6.5",
  "fleche-droite": "M4 12h15M12.5 5.5 19 12l-6.5 6.5",
  "fleche-gauche": "M20 12H5M11.5 5.5 5 12l6.5 6.5",
  pause: "M8.5 5.5v13M15.5 5.5v13",
  lecture: "M7.5 5.2v13.6L18.5 12Z",
  "fleche-diag": "M7 17 17 7M8.5 7H17v8.5",
  retourner: "M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4v4.5H15",
  plus: "M12 5v14M5 12h14",
  fermer: "M6 6l12 12M18 6 6 18",
  // Pictos d'entretien du dos de l'étiquette (normes de lavage, au même trait).
  lavage:
    "M3 8.5c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0L18.8 19H5.2ZM12 14v.5",
  "sans-chlore": "M12 4.5 20.5 19h-17ZM5 6l14 14M19 6 5 20",
  "sans-sechage":
    "M4.5 4.5h15v15h-15ZM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9M5.5 5.5l13 13M18.5 5.5l-13 13",
  repassage: "M3.5 18.5h17V13H12c-4.2 0-7.2 2-8.5 5.5ZM13.6 13l1-4.5h5.9V13M15.5 15.5v.5",
  "sans-nettoyage":
    "M12 4.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 1 0 0-15M6.7 6.7l10.6 10.6M17.3 6.7 6.7 17.3",
} as const;

export type IconName = keyof typeof paths;

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icone" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}
