/** Largeurs alternées barre / espace : un motif fixe, pas un vrai code. */
const motif = [
  2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 1, 2,
  1, 3, 1, 2, 1, 1, 2, 2, 1, 1, 3, 1, 1, 2,
];

const bars = motif.reduce<{ x: number; w: number }[]>((acc, w, i) => {
  const x = motif.slice(0, i).reduce((sum, n) => sum + n, 0);
  if (i % 2 === 0) acc.push({ x, w });
  return acc;
}, []);
const total = motif.reduce((sum, n) => sum + n, 0);

/** Le code-barres imprimé sur les étiquettes. Décoratif. */
export default function CodeBarres() {
  return (
    <svg
      viewBox={`0 0 ${total} 40`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y="0" width={b.w} height="40" fill="currentColor" />
      ))}
    </svg>
  );
}
