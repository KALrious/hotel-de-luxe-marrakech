import JsonLd from "@/components/JsonLd";
import { withSocial } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { findHotelSlug, getFtourBySlug, getFtours } from "@/lib/markdown";
import { notFound } from "next/navigation";
import HeroDetail from "@/components/HeroDetail";
import InfoSidebar from "@/components/InfoSidebar";
import DetailLayout from "@/components/DetailLayout";
import { Icon } from "@/components/Icon";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ftour = getFtourBySlug(slug);

  if (!ftour) return {};

  return withSocial({
    title: `${ftour.name} | Ftour à Marrakech`,
    description: ftour.description,
    alternates: {
      canonical: `/ftour/${slug}`,
    },
  }, { image: ftour.image });
}

export async function generateStaticParams() {
  return getFtours().map((ftour) => ({ slug: ftour.slug }));
}

export default async function FtourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ftour = getFtourBySlug(slug);
  if (!ftour) notFound();
  const hotelSlug = findHotelSlug(ftour.hotel);

  const others = getFtours()
    .filter((f) => f.slug !== slug)
    .map((f) => ({ href: `/ftour/${f.slug}`, title: f.name, meta: `${f.hotel}, ${f.price}`, image: f.image }));

  return (
    <>
    <JsonLd
      data={[
        breadcrumbSchema([
          { name: "Ftour", path: "/ftour" },
          { name: ftour.name, path: `/ftour/${slug}` },
        ]),
      ]}
    />
    <DetailLayout
      hero={
        <HeroDetail
          title={ftour.name}
          subtitle={ftour.hotel}
          image={ftour.image}
          category={ftour.featured ? "Notre sélection du Ramadan" : "Ftour du Ramadan"}
          parent={{ label: "Ftour", href: "/ftour" }}
        />
      }
      content={ftour.content}
      after={
        ftour.highlights?.length ? (
          <div className="mt-16 max-w-[68ch] border-t border-line pt-10">
            <h2 className="font-display text-3xl">Les points forts</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {ftour.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-bone/90">
                  <Icon name="check" size={20} className="mt-0.5 shrink-0 text-clay" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ) : null
      }
      sidebar={
        <InfoSidebar
          title="Réservation"
          items={[
            { icon: "building", label: ftour.hotel, href: hotelSlug ? `/hotels/${hotelSlug}` : undefined },
            { icon: "clock", label: ftour.timing },
            { icon: "wallet", label: ftour.price },
            ...(ftour.ramadanDates ? [{ icon: "calendar" as const, label: ftour.ramadanDates }] : []),
          ]}
          bookingUrl={ftour.bookingUrl}
          bookingLabel="Réserver mon ftour"
        />
      }
      suggestions={{ title: "Autres ftours", items: others, all: { label: "Tous les ftours", href: "/ftour" } }}
    />
    </>
  );
}
