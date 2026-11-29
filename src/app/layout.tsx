import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://novellatales.com"),
  title: {
    default:
      "Novella | Bespoke Luxury Wedding Cinema & Editorial Photography — New Delhi & Worldwide",
    template: "%s | Novella",
  },
  description:
    "Invitation-only luxury wedding photography and cinematic filmmaking house in Greater Kailash 1, New Delhi, founded by Kush Chauhan. Archival editorial commissions across New Delhi, Udaipur, Jaipur, Goa, Lake Como, and worldwide.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Novella | Bespoke Luxury Wedding Cinema & Editorial Photography — New Delhi & Worldwide",
    description:
      "Not a Wedding. A Novella. A name is given. A legacy is earned. An invitation-only creative house founded by Kush Chauhan in New Delhi.",
    url: "https://novellatales.com",
    siteName: "Novella",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Novella | Bespoke Luxury Wedding Cinema & Editorial Photography — New Delhi & Worldwide",
    description:
      "Invitation-only luxury wedding cinema and archival editorial photography. Founded by Kush Chauhan in Greater Kailash 1, New Delhi.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: "Novella",
  alternateName: "Novella Tales",
  url: "https://novellatales.com",
  email: "kush@novellatales.com",
  telephone: ["+91 99995 68077", "+91 98999 88614"],
  description:
    "Invitation-only luxury wedding photography and cinematic filmmaking creative house founded by Kush Chauhan in Greater Kailash 1, New Delhi.",
  founder: {
    "@type": "Person",
    name: "Kush Chauhan",
    jobTitle: "Director & Custodian of the Brand",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "N5, N Block, Greater Kailash 1",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110048",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "New Delhi" },
    { "@type": "City", name: "Udaipur" },
    { "@type": "City", name: "Jaipur" },
    { "@type": "State", name: "Goa" },
    { "@type": "Place", name: "Lake Como" },
    { "@type": "Place", name: "International Destinations" },
  ],
  knowsAbout: [
    "Luxury Wedding Cinema",
    "Editorial Wedding Photography",
    "Archival Documentary Filmmaking",
    "Destination Heritage Celebrations",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-linen text-espresso font-sans antialiased selection:bg-bronze/20 selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
