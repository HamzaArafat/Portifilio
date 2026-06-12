import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leo Carter — Developer Portfolio",
  description: "Building Digital Experiences. From prototypes to production-ready systems.",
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
