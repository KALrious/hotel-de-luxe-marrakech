import JsonLd from "@/components/JsonLd";
import { withSocial } from "@/lib/seo";
import { spaSchema, breadcrumbSchema } from "@/lib/schema";
import { findHotelSlug, getSpaBySlug, getSpas } from "@/lib/markdown";
import { notFound } from "next/navigation";
import HeroDetail from "@/components/HeroDetail";
import InfoSidebar from "@/components/InfoSidebar";
import DetailLayout from "@/components/DetailLayout";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const spa = getSpaBySlug(slug);

  if (!spa) return {};

  return withSocial({
    title: `${spa.name} | Spa & Bien-être Marrakech`,
    description: spa.description,
    alternates: {
      canonical: `/spas/${slug}`,
    },
  }, { image: spa.image });
}

export async function generateStaticParams() {
  return getSpas().map((spa) => ({ slug: spa.slug }));
}

export default async function SpaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const spa = getSpaBySlug(slug);
  if (!spa) notFound();
  const hotelSlug = findHotelSlug(spa.hotel);

  const others = getSpas()
    .filter((s) => s.slug !== slug)
    .map((s) => ({ href: `/spas/${s.slug}`, title: s.name, meta: s.hotel, image: s.image }));

  return (
    <>
    <JsonLd
      data={[
        spaSchema(spa, hotelSlug),
        breadcrumbSchema([
          { name: "Spas", path: "/spas" },
          { name: spa.name, path: `/spas/${slug}` },
        ]),
      ]}
    />
    <DetailLayout
      hero={
        <HeroDetail
          title={spa.name}
          subtitle={spa.hotel}
          image={spa.image}
          category="Spa et bien-être"
          parent={{ label: "Spas", href: "/spas" }}
        />
      }
      content={spa.content}
      sidebar={
        <InfoSidebar
          title="Le rituel"
          items={[
            ...(spa.highlights ?? []).map((label) => ({ icon: "leaf" as const, label })),
            { icon: "building" as const, label: spa.hotel, href: hotelSlug ? `/hotels/${hotelSlug}` : undefined },
          ]}
          bookingUrl={spa.bookingUrl}
          bookingLabel="Prendre rendez-vous"
          showHelpCard={false}
        />
      }
      suggestions={{ title: "Autres spas", items: others, all: { label: "Tous les spas", href: "/spas" } }}
    />
    </>
  );
}
