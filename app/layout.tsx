import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nuralnisa.org"),
  title: {
    default: "Nur Al Nisa | Light of the Women",
    template: "%s | Nur Al Nisa",
  },
  description:
    "Nur Al Nisa is a community-based organization in Kakuma, Kenya, empowering women and girls through skills development, education, leadership, health awareness and community support.",
  openGraph: {
    title: "Nur Al Nisa | Light of the Women",
    description:
      "Empowering women and girls in refugee and host communities through knowledge, skills and supportive community spaces.",
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
