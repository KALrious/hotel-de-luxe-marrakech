import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import HotelCard from "@/components/HotelCard";
import BookingEngine from "@/components/BookingEngine";
import { getHotels } from "@/lib/markdown";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Réservation de Séjours de Luxe à Marrakech",
  description:
    "Réservez votre séjour dans les plus beaux palais de Marrakech. Service de conciergerie et offres exclusives Palais Ronsard.",
  alternates: {
    canonical: "/reservation",
  },
});

const fmt = (v?: string) =>
  v && /^\d{4}-\d{2}-\d{2}$/.test(v)
    ? new Date(`${v}T12:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })
    : undefined;

export default async function ReservationPage({
  searchParams,
}: {
  searchParams: Promise<{ arrivee?: string; depart?: string; voyageurs?: string }>;
}) {
  const hotels = getHotels();
  const { arrivee, depart, voyageurs } = await searchParams;
  const from = fmt(arrivee);
  const to = fmt(depart);
  const guests = Number(voyageurs) || undefined;

  const summary = [
    from && to ? `Du ${from} au ${to}` : from ? `À partir du ${from}` : null,
    guests ? `${guests} voyageur${guests > 1 ? "s" : ""}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <>
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="Réserver un séjour"
          intro="Choisissez votre adresse : chaque réservation se fait en direct auprès de l'établissement."
          crumb={{ label: "Réservation" }}
        >
          {summary && <p className="mb-4 text-bone">Votre recherche : {summary}.</p>}
          <BookingEngine />
        </PageHeader>

        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-40">
          <div className="grid gap-x-8 gap-y-16 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
            {hotels.map((hotel) => (
              <HotelCard key={hotel.slug} hotel={hotel} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
