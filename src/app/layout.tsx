import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Flitz Interactive | Creative Web Solutions",
  description: "Flitz Interactive provides high-end digital services, portfolio management, and creative consulting.",
  keywords: ["Web Design", "Interactive Media", "Portfolio", "Flitz Interactive"],
  icons: {
    icon: "/icons/url.svg",
    shortcut: "/icons/url.svg",
    apple: "/icons/url.svg",
  },
  openGraph: {
    title: "Flitz Interactive",
    description: "Creative Web Solutions & Portfolio",
    url: "https://flitzinteractive.com",
    siteName: "Flitz Interactive",
    locale: "en_US",
    type: "website",
    images: ["https://flitz-interactive.vercel.app/images/flitz_interactive.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ScrollToTop />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
