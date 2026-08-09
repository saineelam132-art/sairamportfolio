import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SaiRam Ganesh Neelam — Mechanical Engineer | Researcher | Author",
  description:
    "Portfolio of SaiRam Ganesh Neelam — Mechanical Engineering student, researcher, and author. Patent-holder, published researcher, and host of the Bhagavad Gita podcast.",
  keywords: [
    "SaiRam Ganesh Neelam",
    "Mechanical Engineer",
    "Researcher",
    "GVP College of Engineering",
    "UltraTech Cement",
    "Patent",
    "Mechanical Engineering Portfolio",
  ],
  authors: [{ name: "SaiRam Ganesh Neelam" }],
  openGraph: {
    title: "SaiRam Ganesh Neelam — Mechanical Engineer | Researcher | Author",
    description:
      "Mechanical Engineering student, researcher, and author. Patent-holder, published researcher, ISHRAE Student Chapter President.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body className="blueprint-bg min-h-screen">{children}</body>
    </html>
  );
}
