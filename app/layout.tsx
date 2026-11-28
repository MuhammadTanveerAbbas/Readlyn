import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const siteUrl = "https://readlyn.vercel.app";
const siteTitle = "Turn Any Topic Into an Editable Infographic | Readlyn";
const twitterHandle = "@m_tanveerabbas";
// Keep in the 150-160 character range so Google does not truncate the snippet.
const siteDescription =
  "Describe a topic and get a data-rich, editable infographic in seconds. Powered by Groq AI with 9 layouts, 5 themes, and a full canvas editor. Free to try.";
// Keep under ~125 characters so social previews show the full text on mobile.
const ogDescription =
  "Turn any topic into a data-rich, editable infographic in seconds with AI. Try Readlyn free.";

// JSON-LD is added as a script tag because the Metadata API has no field for it.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: siteTitle,
  description: siteDescription,
  url: siteUrl,
  inLanguage: "en-US",
  publisher: {
    "@type": "Person",
    name: "Muhammad Tanveer Abbas",
    url: "https://x.com/m_tanveerabbas",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Readlyn",
  },
  description: siteDescription,
  keywords: [
    "AI infographic generator",
    "infographic maker",
    "Groq AI",
    "gpt-oss",
    "canvas editor",
    "data visualization",
    "content creation",
    "Next.js SaaS",
  ],
  authors: [{ name: "Muhammad Tanveer Abbas" }],
  creator: "Muhammad Tanveer Abbas",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Readlyn",
    locale: "en_US",
    title: siteTitle,
    description: ogDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Readlyn | AI-powered infographic generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title: siteTitle,
    description: ogDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/Readlyn.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta property="og:logo" content={`${siteUrl}/Readlyn.png`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="h-full bg-[var(--surface-base)] overflow-x-hidden font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
