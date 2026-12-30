import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cinzel_Decorative, Cormorant_Garamond, Inter } from "next/font/google";
import SiteNavigation from "@/components/site-navigation";
import "./globals.css";

const brand = Cinzel_Decorative({
  variable: "--font-cinzel-decorative",
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});
const editorial = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});
const interfaceFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ArcaneStack",
  description: "Organiza tus mazos de Magic: The Gathering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${brand.variable} ${editorial.variable} ${interfaceFont.variable} h-full antialiased`}>
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-lilac bg-night text-parchment">
          <nav aria-label="Navegación principal" className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8 sm:py-3 lg:px-12">
            <Link href="/" className="group inline-flex min-h-14 items-center gap-2 text-parchment focus-visible:rounded-sm sm:min-h-[88px] sm:gap-3">
              <Image
                src="/arcanestack-logo.png"
                alt=""
                width={608}
                height={626}
                priority
                className="h-14 w-auto object-contain sm:h-[88px]"
              />
              <span className="font-[family-name:var(--font-cinzel-decorative)] text-xl font-bold tracking-tight sm:text-2xl">ArcaneStack</span>
            </Link>
            <SiteNavigation />
          </nav>
        </header>
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="mt-auto bg-night px-5 py-5 text-center text-sm leading-6 text-lilac sm:px-8">
          <p>No afiliado a Wizards of the Coast. Datos e imágenes de Scryfall.</p>
        </footer>
      </body>
    </html>
  );
}
