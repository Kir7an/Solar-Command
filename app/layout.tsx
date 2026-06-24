import type { Metadata } from "next";
import { Archivo, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Solar Command — Dual-Axis Solar Tracking Dashboard",
  description:
    "Real-time solar panel tracking platform with sun position computation, animated sky-dome path diagram, energy yield comparison across global locations, and temperature derate performance analysis.",
  keywords: ["solar tracking", "photovoltaics", "sun position", "energy yield", "solar engineering", "dual-axis tracking"],
  authors: [{ name: "Kirtan Samji" }],
  openGraph: {
    title: "Solar Command — Dual-Axis Solar Tracking Dashboard",
    description: "Professional solar tracking dashboard with real-time sun position and energy yield analysis.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${archivo.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-canvas text-frost antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
