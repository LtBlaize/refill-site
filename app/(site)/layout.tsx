import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Noto_Sans_KR } from "next/font/google";
import "./site.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-outfit",
});
const noto = Noto_Sans_KR({
  weight: ["500", "700", "900"],
  preload: false,
  variable: "--font-noto-kr",
});

export const metadata: Metadata = {
  title: "SAMGYUPBOB UNLIMITED (\uC0BC\uACB9\uC0B4) | Santa Rosa, Laguna",
  description: "Unlimited K-BBQ in Brgy. Dila, Santa Rosa, Laguna.",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${jakarta.variable} ${outfit.variable} ${noto.variable}`}
    >
      <body className="bg-cream font-sans text-charcoal antialiased pb-24 selection:bg-terracotta selection:text-white md:pb-12">
        {children}
      </body>
    </html>
  );
}
