import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Strievo Agency | Digital Marketing Services & Brand Growth Solutions",
  description: "Transform your digital presence with Strievo Agency's expert digital marketing services. We deliver measurable growth through SEO, social media, content creation, and innovative brand strategies.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-64x64.png", sizes: "64x64", type: "image/png" },
      { url: "/strievologo.png", sizes: "any", type: "image/png" },
    ],
    apple: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/strievologo.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  keywords: [
    "digital marketing agency", 
    "SEO services", 
    "social media marketing", 
    "brand strategy", 
    "content creation", 
    "web development", 
    "email marketing", 
    "PPC advertising", 
    "video production", 
    "brand identity",
    "growth marketing",
    "online marketing",
    "digital agency",
    "marketing solutions",
    "business growth"
  ],
  authors: [{ name: "Strievo Agency" }],
  creator: "Strievo Agency",
  publisher: "Strievo Agency",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Strievo Agency | Digital Marketing Services & Brand Growth Solutions",
    description: "Expert digital marketing agency delivering measurable growth through SEO, social media, content creation, and innovative brand strategies for businesses worldwide.",
    url: "https://strievoagency.com",
    siteName: "Strievo Agency",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Strievo Agency - Digital Marketing Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strievo Agency | Digital Marketing Services & Brand Growth Solutions",
    description: "Expert digital marketing agency delivering measurable growth through SEO, social media, content creation, and innovative brand strategies.",
    images: ["/twitter-image.jpg"],
    creator: "@StrievoAgency",
    site: "@StrievoAgency",
  },
  alternates: {
    canonical: "https://strievoagency.com",
  },
  manifest: "/manifest.json",
  category: "marketing",
  classification: "Business & Economy",
  other: {
    "twitter:label1": "Services",
    "twitter:data1": "Digital Marketing, SEO, Social Media, Brand Strategy",
    "twitter:label2": "Location",
    "twitter:data2": "Global",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/strievologo.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="msapplication-TileImage" content="/strievologo.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
