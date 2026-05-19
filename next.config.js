/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export — required for GitHub Pages (no Node server there).
  output: "export",
  // GitHub Pages serves plain files; Next's image optimizer needs a server.
  images: { unoptimized: true },
  // Emit /about/index.html style paths so deep links resolve on Pages.
  trailingSlash: true,
};

module.exports = nextConfig;
