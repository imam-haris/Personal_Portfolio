import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Haris Imam — Full-Stack Developer",
  description:
    "Portfolio of Haris Imam — Full-Stack Developer & CS Enthusiast at IIT (BHU) Varanasi. Building modern web applications with Next.js, React, and Node.js.",
  keywords: [
    "Haris Imam",
    "Full-Stack Developer",
    "IIT BHU",
    "React",
    "Next.js",
    "Portfolio",
    "Web Developer",
  ],
  openGraph: {
    title: "Haris Imam — Full-Stack Developer",
    description:
      "Full-Stack Developer & CS Enthusiast at IIT (BHU) Varanasi. Building modern web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
