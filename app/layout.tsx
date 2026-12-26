import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";
import { ThemeProvider } from "../components/ThemeProvider";
import { Analytics } from "../components/Analytics";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tommarchal.fr";

export const metadata: Metadata = {
  title: "Tom Marchal - Développeur Web Freelance spécialisé en React",
  description:
    "Développeur web freelance spécialisé en React. Je crée des sites modernes, rapides et sur mesure pour aider les entreprises à renforcer leur présence en ligne.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tom Marchal - Développeur Web Freelance spécialisé en React",
    description:
      "Développeur web freelance spécialisé en React. Sites modernes, rapides et sur mesure.",
    url: siteUrl,
    siteName: "Tom Marchal",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Tom Marchal, développeur web freelance React",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tom Marchal - Développeur Web Freelance",
    description:
      "Développeur web freelance spécialisé en React. Sites modernes, rapides et sur mesure.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider>
          <Suspense>
            <Analytics />
          </Suspense>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
