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

const base = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://rishithar-n.github.io");
const title = "Rishitha Reddy Naini | Senior AI Engineer";
const description =
  "Senior AI Engineer focused on evaluated RAG, governed agentic systems, and evidence-first document intelligence.";

export const metadata: Metadata = {
  metadataBase: base,
  title: {
    default: title,
    template: "%s | Rishitha Reddy Naini",
  },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/og.png", width: 1734, height: 909, alt: "Rishitha Reddy Naini, Senior AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
