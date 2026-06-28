import type { Metadata } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pressStart = Press_Start_2P({
  weight: "400",
  variable: "--font-press-start",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.muhalifanhar.my.id"),
  title: "Alif - Programmer Terkeren di Makassar | Web Developer & Educator",
  description: "Portofolio Alif, Programmer Terkeren di Makassar. Web Developer expert, Founder ZeeTech IT Solution, dan Guru di SMK Telkom Makassar.",
  keywords: ["programmer terkeren di Makassar", "web developer makassar", "ZeeTech IT Solution", "SMK Telkom Makassar"],
  openGraph: {
    title: "Alif - Programmer Terkeren di Makassar",
    description: "Portofolio Alif, Programmer Terkeren di Makassar. Web Developer expert, Founder ZeeTech IT Solution, dan Guru di SMK Telkom Makassar.",
    url: "https://www.muhalifanhar.my.id/",
    siteName: "The Developer's RPG Odyssey",
    images: [
      {
        url: "/avatar.png",
        width: 800,
        height: 600,
        alt: "Alif - Programmer Terkeren di Makassar",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alif - Programmer Terkeren di Makassar",
    description: "Portofolio Alif, Programmer Terkeren di Makassar. Web Developer expert, Founder ZeeTech IT Solution, dan Guru di SMK Telkom Makassar.",
    images: ["/avatar.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "name": "Alif",
        "jobTitle": "Web Developer & Educator",
        "url": "https://zeetech.id",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Makassar",
          "addressRegion": "Sulawesi Selatan",
          "addressCountry": "ID"
        },
        "description": "Programmer Terkeren di Makassar"
      },
      {
        "@type": "LocalBusiness",
        "name": "ZeeTech IT Solution & Academy",
        "image": "https://zeetech.id/logo.png",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Makassar",
          "addressRegion": "Sulawesi Selatan",
          "addressCountry": "ID"
        },
        "url": "https://zeetech.id"
      }
    ]
  };

  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${pressStart.variable} h-full antialiased dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-200 font-sans selection:bg-fuchsia-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
