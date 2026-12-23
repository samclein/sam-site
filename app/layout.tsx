import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

// The retro preview loaded a local copy of IBM Plex Sans (./fonts/ibm-plex-sans.woff2),
// which couldn't be recovered. Google Fonts serves the same family.
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "optional",
  variable: "--font-plex",
});

const description =
  "Sam Clein leads a web developer experience team at Bloomberg in New York.";

export const metadata: Metadata = {
  metadataBase: new URL("https://clein.me"),
  title: { default: "Sam Clein", template: "%s | Sam Clein" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Sam Clein",
    title: "Sam Clein",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sam Clein",
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plex.variable}>
      <body>{children}</body>
    </html>
  );
}
