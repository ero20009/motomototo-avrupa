import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Motomototo | Güvenilir Araç İlanları Platformu",
    template: "%s | Motomototo",
  },
  description:
    "Motomototo'da satılık otomobil, SUV ve ticari araç ilanlarını keşfedin, karşılaştırın ve satıcılarla güvenle iletişime geçin.",
  keywords: [
    "satılık araç",
    "araç ilanları",
    "otomobil ilanları",
    "SUV ilanları",
    "ticari araç",
    "Motomototo",
  ],
  authors: [{ name: "Motomototo" }],
  creator: "Motomototo",
  metadataBase: new URL("https://motomototo.com.tr"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://motomototo.com.tr",
    siteName: "Motomototo",
    title: "Motomototo | Güvenilir Araç İlanları Platformu",
    description:
      "Motomototo'da satılık otomobil, SUV ve ticari araç ilanlarını keşfedin, karşılaştırın ve satıcılarla güvenle iletişime geçin.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Motomototo | Güvenilir Araç İlanları Platformu",
    description:
      "Motomototo'da satılık otomobil, SUV ve ticari araç ilanlarını keşfedin, karşılaştırın ve satıcılarla güvenle iletişime geçin.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://motomototo.com.tr/#organization",
    name: "Motomototo",
    url: "https://motomototo.com.tr",
    logo: "https://motomototo.com.tr/logo.png",
    description: "Türkiye'nin güvenilir araç ilan platformu",
    sameAs: [],
  };

  return (
    <html lang="tr" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
