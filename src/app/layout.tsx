import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NAINA AND ABHI WEDDING INVITATION",
  description:
    "We warmly invite you to join us from 20th to 26th January 2027 in Una, Himachal Pradesh.",
  openGraph: {
    title: "NAINA AND ABHI WEDDING INVITATION",
    description:
      "We warmly invite you to join us from 20th to 26th January 2027 in Una, Himachal Pradesh.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NAINA AND ABHI WEDDING INVITATION",
    description:
      "We warmly invite you to join us from 20th to 26th January 2027 in Una, Himachal Pradesh.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
