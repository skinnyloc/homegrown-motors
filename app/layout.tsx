import type { Metadata } from "next";
import { Bebas_Neue, Jost } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "London Family Solutions LLC - Lawn Care, Handyman & Exterior Services in Punta Gorda",
  description: "Affordable lawn care, handyman & exterior services in Punta Gorda, FL. Owned by Van London. Budget-friendly pricing for homeowners and rental properties. Custom quotes available.",
  keywords: "lawn care, handyman, exterior cleaning, Punta Gorda, pressure washing, gutter cleaning, home maintenance, Van London, London Family Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${bebasNeue.variable} ${jost.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
