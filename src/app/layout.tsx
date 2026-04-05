import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Pearl Dental Center | Cosmetic & Family Dentistry in Bothell, WA",
    template: "%s | Pearl Dental Center",
  },
  description:
    "Pearl Dental Center offers premium cosmetic and family dentistry in Bothell, WA. ZOOM! whitening, veneers, implants, and spa-like comfort. Serving Bothell, Kirkland & Woodinville.",
  keywords: [
    "dentist Bothell WA",
    "cosmetic dentistry Bothell",
    "family dentist Kirkland",
    "dental implants Bothell",
    "teeth whitening Bothell",
    "porcelain veneers",
    "ZOOM whitening",
    "Pearl Dental Center",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pearldentalcenter.com",
    siteName: "Pearl Dental Center",
    title: "Pearl Dental Center | Beauty. Health. Confidence.",
    description:
      "Premium cosmetic and family dentistry in Bothell, WA. Serving Bothell, Kirkland & Woodinville with spa-like comfort and exceptional care.",
  },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://pearldentalcenter.com"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Pearl Dental Center",
  description:
    "Cosmetic and family dentistry in Bothell, WA. Serving Bothell, Kirkland, and Woodinville.",
  url: "https://pearldentalcenter.com",
  telephone: "+14254852978",
  address: {
    "@type": "PostalAddress",
    streetAddress: "12900 NE 180th St #210",
    addressLocality: "Bothell",
    addressRegion: "WA",
    postalCode: "98011",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.7887,
    longitude: -122.2051,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "17:00",
      description: "By appointment only",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "76",
  },
  sameAs: ["https://www.facebook.com/PearlDentalCtr/"],
  medicalSpecialty: ["Cosmetic Dentistry", "Family Dentistry", "Implant Dentistry"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
