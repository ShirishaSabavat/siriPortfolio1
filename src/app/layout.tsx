import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Shirisha Sabavat | Frontend Developer",
  description: "Personal portfolio of Shirisha Sabavat, Frontend Developer specializing in React.js and Next.js.",
  metadataBase: new URL("https://shirisha-portfolio.dev"),
  openGraph: {
    title: "Shirisha Sabavat | Frontend Developer",
    description: "Frontend portfolio with projects, experience, and contact details.",
    url: "https://shirisha-portfolio.dev",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Shirisha Sabavat | Frontend Developer",
    description: "Frontend portfolio with projects, experience, and contact details."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
