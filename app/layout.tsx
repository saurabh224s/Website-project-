import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "./smooth-scroll";

export const metadata: Metadata = {
  title: "HAOQI©2026 — Design Engineering",
  description: "A recreation study of Haoqi Wen's design engineering portfolio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SmoothScroll>{children}</SmoothScroll></body></html>;
}