import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Export 100 % statique (dossier out/) : hébergeable gratuitement partout.
  output: "export",
  // Pas de serveur d'optimisation d'images en statique : on sert les fichiers tels quels.
  images: { unoptimized: true },
};

export default nextConfig;
