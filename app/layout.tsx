import type { Metadata, Viewport } from "next";
import "@fontsource/overpass/latin-400.css";
import "@fontsource/overpass/latin-600.css";
import "@fontsource/overpass/latin-900.css";
import { profile } from "@/lib/data";
import "./globals.css";

const title = `${profile.name}, ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://nacefmoula.github.io"),
  title,
  description: profile.bio,
  authors: [{ name: profile.name }],
  openGraph: { title, description: profile.bio, type: "website", url: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1322" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
