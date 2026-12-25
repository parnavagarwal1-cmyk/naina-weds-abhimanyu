import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naina Jaswal weds Abhimanyu Thakur — Wedding Invitation",
  description:
    "We warmly invite you to join us from 20th to 26th January 2027 in Una, Himachal Pradesh.",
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
