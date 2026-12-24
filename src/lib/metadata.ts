import { t, type Locale, type Key } from "./i18n";
import "./translations";
const heroImage = "/images/transport-hero.jpg";
export function metadata(locale: Locale, key: Key = "home") {
  const title = `${t(locale, key)} | REDCORE EXPRESS`;
  const descriptions: Partial<Record<Key, Key>> = {
    home: "intro",
    services: "partnerDesc",
    about: "aboutDesc",
    contact: "contactDesc",
    quote: "quoteDesc",
    tracking: "trackingDesc",
    reviews: "reviewsDesc",
  };
  const description = t(locale, descriptions[key] ?? "freightDesc");
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
