import { content } from "@/data/content";

/** Pied de page — mention discrète + stack, en monospace. */
export default function Footer() {
  const { footer, identity, site } = content;

  return (
    <footer className="border-t border-line px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 font-mono text-[0.7rem] tracking-[0.16em] text-faint md:flex-row md:items-center md:justify-between">
        <span>
          © {site.year} {identity.name.toUpperCase()} — {footer.note}
        </span>
        {footer.builtWith && (
          <span className="text-ash">{footer.builtWith}</span>
        )}
      </div>
    </footer>
  );
}
