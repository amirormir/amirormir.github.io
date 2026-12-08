import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { content } from "@/data/content";
import Motion from "@/components/Motion";
import Frame from "@/components/Frame";
import Footer from "@/components/Footer";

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
        <Motion>
          <Frame />
          <main>{children}</main>
          <Footer />
        </Motion>
      </body>
    </html>
  );
}
