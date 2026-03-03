import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Grift Alert — We Keep Receipts 🧾",
  description: "Exposing grift wherever we find it. Politicians, CEOs, influencers — anyone grifting gets exposed. We keep receipts.",
  openGraph: {
    title: "The Grift Alert",
    description: "We Keep Receipts 🧾",
    url: "https://thegriftalert.com",
    siteName: "The Grift Alert",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@TheGriftAlert",
    creator: "@TheGriftAlert",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}