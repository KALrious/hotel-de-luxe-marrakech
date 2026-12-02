import { getContentItems, getFtours, getHotels, getRestaurants, getSpas } from "@/lib/markdown";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const line = (title: string, path: string, description?: string) =>
  `- [${title}](${SITE_URL}${path})${description ? `: ${description}` : ""}`;

/** llms.txt (https://llmstxt.org): a plain map of the site for AI assistants. */
export function GET() {
  const sections: [string, string[]][] = [
    ["Hôtels de luxe", getHotels().map((h) => line(h.title, `/hotels/${h.slug}`, h.description))],
    ["Restaurants", getRestaurants().map((r) => line(`${r.name} (${r.hotel})`, `/gastronomie/${r.slug}`, r.description))],
    ["Spas", getSpas().map((s) => line(`${s.name} (${s.hotel})`, `/spas/${s.slug}`, s.description))],
    ["Ftour du Ramadan", getFtours().map((f) => line(`${f.name} (${f.hotel})`, `/ftour/${f.slug}`, f.description))],
    ["Magazine", getContentItems("articles").map((i) => line(i.title, `/articles/${i.slug}`, i.description))],
    ["Guides", getContentItems("guides").map((i) => line(i.title, `/guides/${i.slug}`, i.description))],
    ["Interviews", getContentItems("interviews").map((i) => line(i.title, `/interviews/${i.slug}`, i.description))],
  ];

  const body = [
    `# ${SITE_NAME}`,
    "",
    "> Guide des plus beaux hôtels de luxe, restaurants et spas de Marrakech, avec une mise en avant du Palais Ronsard Relais & Châteaux.",
    "",
    ...sections
      .filter(([, items]) => items.length > 0)
      .flatMap(([title, items]) => [`## ${title}`, "", ...items, ""]),
    "## Pratique",
    "",
    line("Contact et conciergerie", "/contact"),
    line("Réservation", "/reservation"),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
