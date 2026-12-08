/**
 * MotsComposes — un mot à trait d'union (« full-stack ») ne se coupe pas en
 * fin de ligne : la ligne casse entre deux mots, jamais au milieu d'un.
 */
export default function MotsComposes({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((bout, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {bout}
      </span>
    ) : (
      bout
    )
  );
}
