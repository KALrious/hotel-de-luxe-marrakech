import JsonLd from "@/components/JsonLd";
import { withSocial } from "@/lib/seo";
import { restaurantSchema, breadcrumbSchema } from "@/lib/schema";
import { findHotelSlug, getRestaurantBySlug, getRestaurants } from "@/lib/markdown";
import { notFound } from "next/navigation";
import HeroDetail from "@/components/HeroDetail";
import InfoSidebar from "@/components/InfoSidebar";
import DetailLayout from "@/components/DetailLayout";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const rest = getRestaurantBySlug(slug);

  if (!rest) return {};

  return withSocial({
    title: `${rest.name} | Gastronomie Marrakech`,
    description: rest.description,
    alternates: {
      canonical: `/gastronomie/${slug}`,
    },
  }, { image: rest.image });
}

export async function generateStaticParams() {
  return getRestaurants().map((rest) => ({ slug: rest.slug }));
}

export default async function RestaurantDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rest = getRestaurantBySlug(slug);
  if (!rest) notFound();
  const hotelSlug = findHotelSlug(rest.hotel);

  const others = getRestaurants()
    .filter((r) => r.slug !== slug)
    .slice(0, 3)
    .map((r) => ({ href: `/gastronomie/${r.slug}`, title: r.name, meta: r.hotel, image: r.image }));

  return (
    <>
    <JsonLd
      data={[
        restaurantSchema(rest, hotelSlug),
        breadcrumbSchema([
          { name: "Gastronomie", path: "/gastronomie" },
          { name: rest.name, path: `/gastronomie/${slug}` },
        ]),
      ]}
    />
    <DetailLayout
      hero={
        <HeroDetail
          title={rest.name}
          subtitle={rest.hotel}
          image={rest.image}
          category={rest.cuisine}
          parent={{ label: "Gastronomie", href: "/gastronomie" }}
        />
      }
      content={rest.content}
      sidebar={
        <InfoSidebar
          title="La table"
          items={[
            { icon: "dish", label: rest.cuisine },
            { icon: "chef", label: `Chef : ${rest.chef}` },
            { icon: "building", label: rest.hotel, href: hotelSlug ? `/hotels/${hotelSlug}` : undefined },
          ]}
          bookingUrl={rest.bookingUrl}
          bookingLabel="Réserver une table"
          showHelpCard={false}
        />
      }
      suggestions={{ title: "D'autres tables", items: others, all: { label: "Toutes les tables", href: "/gastronomie" } }}
    />
    </>
  );
}
