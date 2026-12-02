import JsonLd from "@/components/JsonLd";
import { collectionSchema } from "@/lib/schema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HotelCard from "@/components/HotelCard";
import PageHeader from "@/components/PageHeader";
import { getHotels } from "@/lib/markdown";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Hôtels de Luxe à Marrakech | Notre Sélection d'Exception",
  description:
    "Découvrez notre collection exclusive des plus beaux hôtels et palais de Marrakech. Luxe, raffinement et hospitalité marocaine.",
  alternates: {
    canonical: "/hotels",
  },
});

export default function HotelsListingPage() {
  const hotels = getHotels();
  const [lead, ...rest] = hotels;

  return (
    <>
      <JsonLd
        data={collectionSchema(
          { name: "Hôtels de luxe à Marrakech", path: "/hotels" },
          hotels.map((h) => ({ name: h.title, path: `/hotels/${h.slug}` })),
        )}
      />
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="La collection Marrakech"
          intro={`${hotels.length} établissements retenus pour leur caractère, du palais de la médina au resort de la Palmeraie.`}
          crumb={{ label: "Hôtels" }}
        />

        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-40">
          {lead && (
            <div className="border-t border-line pt-14" data-reveal>
              <HotelCard hotel={lead} aspect="aspect-[4/3] md:aspect-[21/9]" sizes="95vw" />
            </div>
          )}

          <div
            className="mt-20 grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3 lg:[&>*:nth-child(3n+2)]:mt-20"
            data-reveal-group
          >
            {rest.map((hotel) => (
              <HotelCard key={hotel.slug} hotel={hotel} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
