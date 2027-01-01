import React from "react";
import Navbar from "@/components/Navbar";
import { siteUrl } from "@/components/site";
import "@/assets/styles/globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const title = "LBI GROUP HEADQUARTERS";
const description = "This is the official website of LBI GROUP online radios";

// Defaults for every page. A page that exports its own metadata replaces these.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: "lbi radio, group, online, radio, zaman, oldies, hits, albal",
  icons: { shortcut: "/favicon.ico" },
  openGraph: {
    title,
    description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LBI GROUP Image",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  other: {
    "facebook-domain-verification": "glg94s3dve1479l98deqmw3qyuuoxw",
    // Online Radio Box verification tag
    "orb-verification": "6d1d74399bab9dea",
  },
};

const MainLayout = ({ children }) => {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
};

export default MainLayout;
