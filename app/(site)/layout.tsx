import type { Metadata, Viewport } from "next";
import { Anton, Caveat_Brush, Plus_Jakarta_Sans } from "next/font/google";
import "./site.css";

// latin-ext is included so the peso sign (U+20B1) can render in the page font where the font has it.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta" });
const anton = Anton({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-anton" });
const brush = Caveat_Brush({ subsets: ["latin"], weight: "400", variable: "--font-caveat-brush" });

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
      className={`scroll-smooth ${jakarta.variable} ${anton.variable} ${brush.variable}`}
    >
      <body className="bg-cream font-sans text-charcoal antialiased selection:bg-terracotta selection:text-white">
        {children}
      </body>
    </html>
  );
}

