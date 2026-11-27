import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const siteUrl = "https://readlyn.vercel.app";
const siteTitle = "Turn Any Topic Into an Editable Infographic | Readlyn";
// Keep under ~155 characters so Google does not truncate the search snippet.
const siteDescription =
  "Describe a topic and get a data-rich, editable infographic in seconds. Powered by Groq AI with 9 layouts, 5 themes, and a full canvas editor.";
// Keep under ~125 characters so social previews show the full text on mobile.
const ogDescription =
  "Turn any topic into a data-rich, editable infographic in seconds with AI. Try Readlyn free.";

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
    title: siteTitle,
    description: ogDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [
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
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="h-full bg-[var(--surface-base)] overflow-x-hidden font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
