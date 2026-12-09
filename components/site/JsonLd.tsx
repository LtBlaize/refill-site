import { getBusiness } from "@/lib/crm";

export default async function JsonLd() {
  const biz = await getBusiness();
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Samgyupbob",
    servesCuisine: "Grilled pork, chicken and beef",
    priceRange: `\u20B1${Math.min(...biz.menus.map((m) => m.amount))}-\u20B1${Math.max(...biz.menus.map((m) => m.amount))}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: biz.address.split(",").slice(0, 2).join(",").trim(),
      addressLocality: "Santa Rosa",
      addressRegion: "Laguna",
      addressCountry: "PH",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: biz.opens,
        closes: biz.closes,
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}