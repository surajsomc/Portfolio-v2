import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FloatingShapes } from "@/components/effects/FloatingShapes";
import { CursorSpotlight } from "@/components/effects/CursorSpotlight";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Suraj Somarajan | SDE @ AWS",
  description:
    "Software Development Engineer at AWS (RDS/Aurora). Backend engineer specializing in distributed systems, cloud infrastructure, and databases.",
  keywords: [
    "Suraj Somarajan",
    "Software Engineer",
    "AWS",
    "Backend Engineer",
    "RDS",
    "Aurora",
    "Distributed Systems",
  ],
  openGraph: {
    title: "Suraj Somarajan | SDE @ AWS",
    description:
      "Software Development Engineer at AWS (RDS/Aurora). Backend engineer specializing in distributed systems, cloud infrastructure, and databases.",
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
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <FloatingShapes />
        <CursorSpotlight />
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}
