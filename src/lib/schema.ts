import type { HotelData, RestaurantData, SpaData, ContentItem } from "@/lib/markdown";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";

type Json = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const marrakechAddress = (locality?: string): Json => ({
  "@type": "PostalAddress",
  ...(locality && !/^marrakech$/i.test(locality) ? { streetAddress: locality } : {}),
  addressLocality: "Marrakech",
  addressCountry: "MA",
});

/** External booking/official site, used as sameAs. Internal paths are ignored. */
const officialUrl = (url?: string) => (url && /^https?:\/\//.test(url) ? [url] : undefined);

export function siteSchema(): Json[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/icon.png"),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "fr-FR",
      publisher: { "@id": ORG_ID },
    },
  ];
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function hotelSchema(hotel: HotelData): Json {
  const location = hotel.location?.split(",")[0]?.trim();
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": `${absoluteUrl(`/hotels/${hotel.slug}`)}#hotel`,
    name: hotel.title,
    description: hotel.description,
    url: absoluteUrl(`/hotels/${hotel.slug}`),
    image: absoluteUrl(hotel.image),
    address: marrakechAddress(location),
    ...(hotel.stars ? { starRating: { "@type": "Rating", ratingValue: hotel.stars } } : {}),
    ...(hotel.amenities?.length
      ? {
          amenityFeature: hotel.amenities.map((name) => ({
            "@type": "LocationFeatureSpecification",
            name,
            value: true,
          })),
        }
      : {}),
    sameAs: officialUrl(hotel.bookingUrl),
  };
}

const hotelRef = (name: string, slug?: string): Json =>
  slug ? { "@type": "Hotel", "@id": `${absoluteUrl(`/hotels/${slug}`)}#hotel`, name } : { "@type": "Hotel", name };

export function restaurantSchema(rest: RestaurantData, hotelSlug?: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: rest.name,
    description: rest.description,
    url: absoluteUrl(`/gastronomie/${rest.slug}`),
    image: absoluteUrl(rest.image),
    servesCuisine: rest.cuisine,
    address: marrakechAddress(),
    containedInPlace: hotelRef(rest.hotel, hotelSlug),
    sameAs: officialUrl(rest.bookingUrl),
  };
}

export function spaSchema(spa: SpaData, hotelSlug?: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    name: spa.name,
    description: spa.description,
    url: absoluteUrl(`/spas/${spa.slug}`),
    image: absoluteUrl(spa.image),
    address: marrakechAddress(),
    containedInPlace: hotelRef(spa.hotel, hotelSlug),
    sameAs: officialUrl(spa.bookingUrl),
  };
}

export function articleSchema(item: ContentItem, path: string, kind: "Article" | "NewsArticle" = "Article"): Json {
  return {
    "@context": "https://schema.org",
    "@type": kind,
    headline: item.title,
    description: item.description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    inLanguage: "fr-FR",
    ...(item.image ? { image: absoluteUrl(item.image) } : {}),
    ...(item.date ? { datePublished: item.date, dateModified: item.updated ?? item.date } : {}),
    author: { "@id": ORG_ID, "@type": "Organization", name: SITE_NAME },
    publisher: { "@id": ORG_ID },
  };
}

/** Listing page: a CollectionPage whose main entity is the ordered list of items. */
export function collectionSchema(page: { name: string; path: string }, items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page.name,
    url: absoluteUrl(page.path),
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}
