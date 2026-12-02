import { MetadataRoute } from "next";
import {
  getHotels,
  getRestaurants,
  getSpas,
  getFtours,
  getContentItems,
  type ContentItem,
} from "@/lib/markdown";

// Only real dates: a lastmod that changes on every build teaches Google to ignore it.
function contentDate(item: ContentItem) {
  const date = item.updated ?? item.date;
  return date ? { lastModified: new Date(date) } : {};
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.hotel-de-luxe-marrakech.com";

  // Static routes
  const staticRoutes = [
    "",
    "/cgv",
    "/contact",
    "/galerie",
    "/histoire",
    "/mentions-legales",
    "/partenariat",
    "/reservation",
    "/articles",
    "/guides",
    "/interviews",
    "/hotels",
    "/gastronomie",
    "/spas",
    "/ftour",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Dynamic routes
  const hotels = getHotels().map((hotel) => ({
    url: `${baseUrl}/hotels/${hotel.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const restaurants = getRestaurants().map((restaurant) => ({
    url: `${baseUrl}/gastronomie/${restaurant.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const spas = getSpas().map((spa) => ({
    url: `${baseUrl}/spas/${spa.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const ftours = getFtours().map((ftour) => ({
    url: `${baseUrl}/ftour/${ftour.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const articles = getContentItems("articles").map((item) => ({
    url: `${baseUrl}/articles/${item.slug}`,
    ...contentDate(item),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const guides = getContentItems("guides").map((item) => ({
    url: `${baseUrl}/guides/${item.slug}`,
    ...contentDate(item),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const interviews = getContentItems("interviews").map((item) => ({
    url: `${baseUrl}/interviews/${item.slug}`,
    ...contentDate(item),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...hotels,
    ...restaurants,
    ...spas,
    ...ftours,
    ...articles,
    ...guides,
    ...interviews,
  ];
}
