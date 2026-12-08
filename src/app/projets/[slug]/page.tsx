import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content } from "@/data/content";
import Frame from "@/components/Frame";
import Footer from "@/components/Footer";
import Vitrine from "@/components/Vitrine";
import Contact from "@/components/Contact";

// Une page par vitrine, écrite à l'export ; toute autre adresse est un 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return content.vitrines.map((v) => ({ slug: v.project }));
}

function trouver(slug: string) {
  const vitrine = content.vitrines.find((v) => v.project === slug);
  const project = content.projects.find((p) => p.id === slug);
  return vitrine && project ? { vitrine, project } : undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trouve = trouver(slug);
  if (!trouve) return {};
  return {
    title: `${trouve.project.name} · ${trouve.project.kind} — ${content.identity.name}`,
    description: trouve.vitrine.description,
  };
}

export default async function PageVitrine({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trouve = trouver(slug);
  if (!trouve) notFound();

  return (
    <>
      <Frame vitrine={slug} />
      <main>
        <Vitrine vitrine={trouve.vitrine} />
        <Contact />
      </main>
      <Footer haut="#vitrine" />
    </>
  );
}
