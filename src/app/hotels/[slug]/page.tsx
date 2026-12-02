import JsonLd from "@/components/JsonLd";
import { withSocial } from "@/lib/seo";
import { hotelSchema, breadcrumbSchema } from "@/lib/schema";
import { getHotelBySlug, getHotels, getVenuesForHotel } from "@/lib/markdown";
import { notFound } from "next/navigation";
import HeroDetail from "@/components/HeroDetail";
import InfoSidebar from "@/components/InfoSidebar";
import DetailLayout from "@/components/DetailLayout";
import HotelVenues from "@/components/HotelVenues";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);

  if (!hotel) return {};

  return withSocial({
    title: `${hotel.title} | Hôtel de Luxe Marrakech`,
    description: hotel.description,
    alternates: {
      canonical: `/hotels/${slug}`,
    },
  }, { image: hotel.image });
}

export async function generateStaticParams() {
  return getHotels().map((hotel) => ({ slug: hotel.slug }));
}

export default async function HotelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);
  if (!hotel) notFound();

  const others = getHotels()
    .filter((h) => h.slug !== slug)
    .slice(0, 3)
    .map((h) => ({ href: `/hotels/${h.slug}`, title: h.title, meta: h.location, image: h.image }));

  const { restaurants, spas, ftours } = getVenuesForHotel(slug);
  const venues = [
    ...restaurants.map((r) => ({ href: `/gastronomie/${r.slug}`, name: r.name, kind: `Restaurant, ${r.cuisine}` })),
    ...spas.map((s) => ({ href: `/spas/${s.slug}`, name: s.name, kind: "Spa" })),
    ...ftours.map((f) => ({ href: `/ftour/${f.slug}`, name: f.name, kind: "Ftour du Ramadan" })),
  ];

  return (
    <>
    <JsonLd
      data={[
        hotelSchema(hotel),
        breadcrumbSchema([
          { name: "Hôtels", path: "/hotels" },
          { name: hotel.title, path: `/hotels/${slug}` },
        ]),
      ]}
    />
    <DetailLayout
      hero={
        <HeroDetail
          title={hotel.title}
          image={hotel.image}
          stars={hotel.stars}
          location={hotel.location}
          category={hotel.category}
          parent={{ label: "Hôtels", href: "/hotels" }}
        />
      }
      content={hotel.content}
      after={<HotelVenues hotel={hotel.title} venues={venues} />}
      sidebar={
        <InfoSidebar
          title="Services et atouts"
          items={(hotel.amenities ?? []).map((label) => ({ icon: "check" as const, label }))}
          bookingUrl={hotel.bookingUrl}
          bookingLabel="Réserver mon séjour"
        />
      }
      suggestions={{ title: "D'autres adresses", items: others, all: { label: "Toute la collection", href: "/hotels" } }}
    />
    </>
  );
}
