import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Homegrown Motors LLC - Mobile Mechanic & Roadside Assistance",
  description: "Professional mobile mechanic and roadside assistance serving Southwest Florida. Punta Gorda, Port Charlotte, Fort Myers and surrounding areas. Quality car repairs at your location!",
  keywords: "mobile mechanic, roadside assistance, Southwest Florida, Punta Gorda, Port Charlotte, Fort Myers, car repair, oil change, brake service",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${bebasNeue.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
