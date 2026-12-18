import type { Metadata } from "next";
import { Bagel_Fat_One, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bagel = Bagel_Fat_One({
  variable: "--font-bagel",
  weight: "400",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paradigm Boombox",
  description: "A hand-drawn boombox that plays live radio from around the world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bagel.variable} ${bricolage.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-bus-yellow font-sans text-ink">{children}</body>
    </html>
  );
}
