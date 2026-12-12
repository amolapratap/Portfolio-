import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/data/themes";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050608" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6f8" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.domain),
  title: {
    default: "Amol Pratap — Full Stack Developer & Software Engineer",
    template: "%s | Amol Pratap",
  },
  description:
    "Portfolio of Amol Pratap (amolpratap.com) — Final-year B.Tech CSE undergraduate, IIT Madras Diplomas in Data Science & Programming, and creator of AlphaResult (Web & Android).",
  keywords: [
    "Amol Pratap",
    "amolpratap.com",
    "Full Stack Developer",
    "Software Engineer",
    "AlphaResult",
    "Next.js Developer",
    "React Native Developer",
    "FastAPI",
    "IIT Madras Data Science",
    "Katihar Engineering College",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.domain }],
  creator: PROFILE.fullName,
  alternates: {
    canonical: PROFILE.domain,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.domain,
    siteName: "Amol Pratap — Portfolio",
    title: "Amol Pratap — Full Stack Developer & Software Engineer",
    description:
      "Building ideas into real-world products. Creator of AlphaResult (Web & Android), final-year Computer Science undergraduate, and IIT Madras Diplomas in Data Science & Programming.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amol Pratap — Full Stack Developer & Software Engineer",
    description:
      "Building ideas into real-world products. Creator of AlphaResult (Web & Android) using Next.js, React Native, FastAPI, and MongoDB.",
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

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    var valid = ["obsidian", "cyber", "nebula", "light"];
    var theme = valid.indexOf(saved) !== -1 ? saved : ${JSON.stringify(DEFAULT_THEME)};
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme === "light" ? "light" : "dark";
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    url: PROFILE.domain,
    jobTitle: "Full Stack Developer & Software Engineer",
    description: PROFILE.heroSupporting,
    sameAs: [
      PROFILE.links.github,
      PROFILE.links.linkedin,
      PROFILE.links.alphaResult,
    ].filter(Boolean),
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Katihar Engineering College (KEC), Katihar",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Indian Institute of Technology Madras (IIT Madras)",
      },
    ],
  };

  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-ink"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
