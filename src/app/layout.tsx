import type { Metadata } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { content } from "@/data/content";
import Motion from "@/components/Motion";
import Frame from "@/components/Frame";
import Footer from "@/components/Footer";

// Display — caractère & optique pour les grands titres.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

// Body — grotesque chaleureux et lisible.
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

// Utilitaire — données, étiquettes, annotations.
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: content.site.title,
  description: content.site.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={content.site.lang}
      className={`${bricolage.variable} ${hanken.variable} ${jetbrains.variable}`}
    >
      <body className="grain">
        {/* Active les états d'animation avant le paint (anti-flash). */}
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
