import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothLayout from "@/components/layout/SmoothLayout";
import MagneticCursor from "@/components/cursor/MagneticCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "UStruct Steel Detailing | Precision Tekla Engineering for USA",
  description:
    "Expert structural steel detailing firm. Tekla Structures specialists delivering shop drawings, BIM coordination, and 3D models to USA clients in 48 hours.",
  keywords: [
    "steel detailing",
    "Tekla Structures",
    "shop drawings",
    "structural steel",
    "BIM coordination",
    "AISC",
    "USA steel detailing",
  ],
  openGraph: {
    title: "UStruct Steel Detailing",
    description: "Precision Tekla Engineering for America's Skyline",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-void text-[#F0F4FF] antialiased">
        <SmoothLayout>
          <MagneticCursor />
          <ScrollProgress />
          <Navigation />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </SmoothLayout>
      </body>
    </html>
  );
}
