import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

//TODO: Update metadata values to match your app details

export const metadata: Metadata = {
  title: "Insta-Desc | Instagram Caption Template Tool for Business",
  description:
    "Template-based Instagram description generator for business owners. Create consistent, professional post captions by filling in product names and details. Copy and paste ready descriptions instantly.",
  keywords: [
    "instagram captions",
    "instagram description generator",
    "instagram template tool",
    "social media templates",
    "product description generator",
    "instagram business tool",
    "caption templates",
    "instagram post templates",
    "copy paste captions",
    "social media management",
  ],
  authors: [{ name: "Your Name/Company Name" }],
  creator: "Your Name/Company Name",
  publisher: "Your Name/Company Name",

  // Open Graph metadata for social sharing (Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourdomain.com",
    siteName: "Insta-Desc",
    title: "Insta-Desc | Instagram Caption Template Tool for Business",
    description:
      "Create consistent Instagram post descriptions in seconds. Save your templates, fill in product details, and instantly copy perfectly formatted descriptions.",
    images: [
      {
        url: "https://yourdomain.com/og-image.png", // 1200x630px recommended
        width: 1200,
        height: 630,
        alt: "Insta-Desc - Instagram Description Template Generator",
      },
    ],
  },

  // Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    site: "@yourhandle",
    creator: "@yourhandle",
    title: "Insta-Desc | Instagram Caption Template Tool for Business",
    description:
      "Create consistent Instagram post descriptions in seconds with customizable templates.",
    images: ["https://yourdomain.com/twitter-image.png"], // 1200x675px recommended
  },

  // Additional metadata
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

  // Icons
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },

  // Manifest for PWA (if you want to make it installable)
  manifest: "/manifest.json",

  // Theme color for browser UI
  themeColor: "#000000", // Change to your brand color

  // Viewport (usually included by default in Next.js)
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },

  // Verification tags (add these when you set up services)
  // verification: {
  //   google: "your-google-verification-code",
  //   yandex: "your-yandex-verification-code",
  // },

  // Category
  category: "Business Tools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
