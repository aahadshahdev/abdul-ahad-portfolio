import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { AmbientBackground } from "@/components/animations/ambient-background";
import { GsapCursor } from "@/components/animations/gsap-cursor";
import { Preloader } from "@/components/animations/preloader";
import { ScrollProgress } from "@/components/animations/scroll-progress";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { profile, socialLinks } from "@/data/profile";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Software Engineer (.NET, Angular & Full-Stack)`,
    template: `%s | ${profile.name}`,
  },
  description: profile.heroSubheadline,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Abdul Ahad Shah",
    "Software Engineer",
    ".NET Developer",
    "Angular Developer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "AgriStack",
    "Applied AI",
    "RAG",
    "AI Agents",
    "Pakistan",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profile.name} Portfolio`,
    title: `${profile.name} — Software Engineer (.NET, Angular & Full-Stack)`,
    description: profile.heroSubheadline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Software Engineer (.NET, Angular & Full-Stack)`,
    description: profile.heroSubheadline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#090a0c" },
  ],
  colorScheme: "dark light",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('aas-theme');
    var theme = (stored === 'light' || stored === 'dark') ? stored : 'dark';
    var root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    jobTitle: "Junior Software Engineer",
    worksFor: {
      "@type": "Organization",
      name: "TAK Devs (Private) Limited",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.institution,
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: profile.location,
    },
    sameAs: socialLinks
      .filter((link) => link.platform !== "email")
      .map((link) => link.href),
    knowsAbout: [
      ".NET Core",
      "C#",
      "Angular",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "Applied AI",
      "RAG",
      "AI Agents",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-canvas text-ink font-sans antialiased">
        <Script id="aas-theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-amber-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-amber-ink"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <SmoothScrollProvider>
            <Preloader />
            <AmbientBackground />
            <GsapCursor />
            <ScrollProgress />
            <Navbar />
            <div id="main-content" className="relative z-10">
              {children}
            </div>
            <Footer />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
