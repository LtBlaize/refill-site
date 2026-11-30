import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "SAMGYUPBOB | Santa Rosa, Laguna",
  description: "Eat-all-you-can grilled pork, chicken and beef in Brgy. Dila, Santa Rosa, Laguna.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SAMGYUPBOB | Santa Rosa, Laguna",
    description: "Eat-all-you-can grilled pork, chicken and beef in Brgy. Dila, Santa Rosa, Laguna.",
    type: "website",
    locale: "en_PH",
  },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${jakarta.variable} ${outfit.variable} ${noto.variable}`}
    >
      <body className="bg-cream font-sans text-charcoal antialiased pb-[calc(6rem+env(safe-area-inset-bottom))] selection:bg-terracotta selection:text-white md:pb-12">
        {children}
      </body>
    </html>
  );
}
