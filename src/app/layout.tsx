import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { Header } from "@/components/sites/dumbo/header";
import { Footer } from "@/components/sites/dumbo/footer";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const sora = Sora({ variable: "--font-sora-var", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://dumbotravelluxury.com"),
  title: {
    default: "Dumbo Travel Luxury - Book a ride anytime, anywhere.",
    template: "%s - Dumbo Travel Luxury",
  },
  description:
    "High-end private chauffeur service. Elevate your travel experience with our transportation services in NY, NJ, Manhattan, Newark and more.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
