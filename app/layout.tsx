import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HAOQI©2026 — Design Engineering / Digital Craft",
  description: "A portfolio reference recreation study inspired by Haoqi Wen’s public website.",
  metadataBase: new URL("https://website-project-eight-nu.vercel.app"),
  openGraph: {
    title: "HAOQI©2026 — Design Engineering / Digital Craft",
    description: "I bring craft & taste to digital work.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
