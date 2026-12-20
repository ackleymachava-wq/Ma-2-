import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { PageTransitionLoader } from "@/components/layout/page-transition-loader";
import { CookieNotice } from "@/components/layout/cookie-notice";
import Navbar from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NHAMPULE | Escritório de Advocacia e Solicitadoria Jurídica",
  description: "Escritório de Advocacia e Solicitadoria Jurídica em Maputo, Moçambique.",
  openGraph: { title: "NHAMPULE | Escritório de Advocacia e Solicitadoria Jurídica", description: "Advocacia e solicitadoria jurídica em Maputo, Moçambique." },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", outfit.variable)}
    >
      <body className="min-h-full flex flex-col">
        <PageTransitionLoader />
        <Navbar />
        {children}
        <Footer />
        <Link href="https://wa.me/258844486666?text=Ol%C3%A1%2C%20gostaria%20de%20contactar%20o%20escrit%C3%B3rio%20NHAMPULE." target="_blank" rel="noreferrer" aria-label="WhatsApp NHAMPULE" className="fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg"><MessageCircle aria-hidden="true" size={26} strokeWidth={1.8} /></Link>
        <CookieNotice />
      </body>
    </html>
  );
}
