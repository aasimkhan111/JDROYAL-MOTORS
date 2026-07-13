import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import StickyBottomNav from "@/components/shared/StickyBottomNav";
import FloatingButtons from "@/components/shared/FloatingButtons";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JD Royal Motors | Drive Your Dream Car",
  description: "Trusted Used Car Dealer Since 2012. Premium certified cars with transparent deals and easy finance.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col pb-16 md:pb-0 relative" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyBottomNav />
        <FloatingButtons />
      </body>
    </html>
  );
}
