import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://annonce-de-d-c-s.vercel.app");

const SHARE_TITLE =
  "2021-2026 : Cinq ans d’anniversaire de décès de Papa Michel Félicien QUENUM";
const SHARE_DESCRIPTION =
  "26 décembre 2021 – 26 décembre 2026. En mémoire de Monsieur Michel Félicien QUENUM, Vigan de la famille AVIMAGBO GBENOU QUENUM de Kinkounsa Ouidah. Messe d’actions de grâce à Calavi chez les Franciscains à partir de 7 heures.";

const OG_IMAGE_URL = "/og-portrait-v2.jpg?v=20261223";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SHARE_TITLE,
  description: SHARE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "In Memoriam — Michel Félicien QUENUM",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: SHARE_TITLE,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
  other: {
    "og:image:secure_url": `${SITE_URL}${OG_IMAGE_URL}`,
    "og:updated_time": "2026-12-23T10:05:00Z",
  },
  icons: {
    icon: "/images/papa-1.jpg",
    apple: "/images/papa-1.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${cinzel.variable} ${jakarta.variable}`}
    >
      <body className="font-sans text-ivory antialiased selection:bg-gold/30">
        {children}
      </body>
    </html>
  );
}
