import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalFeatures from "@/components/GlobalFeatures";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IIA Ghana | The Institute of Internal Auditors Ghana",
  description:
    "The Institute of Internal Auditors Ghana — a full affiliate of IIA Global dedicated to advancing the profession of internal auditing through standards, certifications, training, and professional community.",
  keywords: "internal auditing Ghana, IIA Ghana, CIA certification, audit standards Ghana, internal audit training, AFIIA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[var(--navy)]">
        <Navbar />
        <GlobalFeatures />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
