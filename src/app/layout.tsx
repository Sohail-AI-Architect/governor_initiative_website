import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Footer from "./components/Footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Site metadata for SEO and social previews (UI/content unchanged). */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Governor Sindh Initiative | Tuition-Free IT Education Program",
    template: "%s | Governor Sindh Initiative",
  },
  description:
    "Official-style Governor Sindh Initiative website showcasing tuition-free programs in Cloud, Applied Generative AI, Web3, and modern technology education.",
  applicationName: "Governor Sindh Initiative",
  keywords: [
    "Governor Sindh Initiative",
    "Kamran Khan Tessori",
    "GenEng",
    "Cloud Applied Generative AI",
    "tuition-free IT program",
    "Sindh education program",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Governor Sindh Initiative",
    title: "Governor Sindh Initiative | Tuition-Free IT Education Program",
    description:
      "Explore tuition-free courses in Cloud, Applied Generative AI, Web3, and emerging technologies.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Governor Sindh Initiative website preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Governor Sindh Initiative | Tuition-Free IT Education Program",
    description:
      "Explore tuition-free courses in Cloud, Applied Generative AI, Web3, and emerging technologies.",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#044E83",
};

/** Root layout preserves the original visual design and global footer. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
