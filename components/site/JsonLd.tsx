import { SITE } from "@/lib/site-data";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Samgyupbob",
    servesCuisine: "Grilled pork, chicken and beef",
    priceRange: "\u20B1199-\u20B1499",
    address: {
      "@type": "PostalAddress",
      streetAddress: "364 National Highway 1, Brgy. Dila",
      addressLocality: "Santa Rosa",
      addressRegion: "Laguna",
      addressCountry: "PH",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: SITE.opens,
        closes: SITE.closes,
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