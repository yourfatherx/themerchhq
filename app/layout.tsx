import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Merch HQ — Merch for Colleges, Clubs & Chapters",
  description:
    "The Merch HQ builds premium merchandise for colleges, clubs and student chapters — and gives every group its own online store. Design, sell and ship from one place.",
  keywords: [
    "college merchandise",
    "club merch",
    "custom merch store",
    "student chapter merch",
    "campus apparel",
  ],
  openGraph: {
    title: "The Merch HQ",
    description:
      "Merchandising solutions and custom online stores for colleges, clubs and chapters.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
