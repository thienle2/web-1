import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Paraform — Candidate Opportunities",
  description:
    "Monitor candidate opportunities, scheduling conflicts, and recommended roles.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-white font-[family-name:var(--font-inter)] text-[#000014]">
        {children}
      </body>
    </html>
  );
}
