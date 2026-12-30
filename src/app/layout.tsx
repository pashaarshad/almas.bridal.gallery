import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.almasofficial.in"),
  title: "ALMAS BRIDAL GALLERY | Luxury Bridal Couture Mumbai • London • Colombo",
  description: "27 Years of Timeless Elegance. Handcrafted luxury bridal lehengas, ivory Nikah edits, heirloom dupattas, groom sherwanis, and bespoke couture tailored in any colour, size, and cut.",
  icons: {
    icon: "/logos/icon-02.png",
  },
  openGraph: {
    title: "ALMAS BRIDAL GALLERY | Luxury Bridal Couture",
    description: "27 Years of Timeless Elegance — London | Mumbai | Colombo.",
    url: "https://www.almasofficial.in",
    siteName: "ALMAS Bridal Gallery",
    images: [
      {
        url: "/images/hero-bride.jpg",
        width: 1200,
        height: 630,
        alt: "ALMAS Bridal Gallery Luxury Couture",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#FAF8F5] text-[#222222]">
        {children}
      </body>
    </html>
  );
}
