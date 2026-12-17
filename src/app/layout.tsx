import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Preloader } from "@/components/animations/preloader";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll";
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
    "FarmOS",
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
  themeColor: "#090a0c",
  colorScheme: "dark",
};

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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-canvas text-ink font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-amber-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#090A0C]"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <Preloader />
          <Navbar />
          <div id="main-content">{children}</div>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
