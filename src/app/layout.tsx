import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { content } from "@/data/content";
import Grain from "@/components/Grain";
import Motion from "@/components/Motion";

// Une seule famille : Archivo, avec son axe de largeur (62 → 125).
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: content.site.title,
  description: content.site.description,
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={content.site.lang} className={archivo.variable}>
      <body>
        {/* Signale que JS tourne (le bouton qui retourne l'étiquette). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        {/* Chaque page pose son habillage (Frame, main, Footer). */}
        <Motion>{children}</Motion>
        {/* La pellicule, par-dessus tout ce qui est à l'écran. */}
        <Grain />
      </body>
    </html>
  );
}
