import JsonLd from "@/components/JsonLd";
import { collectionSchema } from "@/lib/schema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Icon } from "@/components/Icon";
import { getFtours } from "@/lib/markdown";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Ftour Ramadan 2026 - Tables d'Exception à Marrakech",
  description:
    "Découvrez les meilleures offres de ftour pour le Ramadan 2026 dans les palaces de Marrakech. Une célébration gastronomique du mois sacré.",
  alternates: {
    canonical: "/ftour",
  },
});

export default function FtourPage() {
  const ftours = [...getFtours()].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const dates = ftours.find((f) => f.ramadanDates)?.ramadanDates;

  return (
    <>
      <JsonLd
        data={collectionSchema(
          { name: "Ftour d'exception à Marrakech", path: "/ftour" },
          ftours.map((h) => ({ name: h.name, path: `/ftour/${h.slug}` })),
        )}
      />
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="Ftour d'exception"
          intro="Rompre le jeûne dans les jardins et les salons des plus beaux palaces de Marrakech."
          crumb={{ label: "Ftour" }}
        >
          {dates && (
            <p className="inline-flex items-center gap-2 border border-line px-4 py-2 text-bone">
              <Icon name="moon" size={18} className="text-clay" />
              Ramadan 2026, {dates}
            </p>
          )}
        </PageHeader>

        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-40">
          <div className="space-y-20 border-t border-line pt-14 md:space-y-28">
            {ftours.map((ftour) => (
              <article key={ftour.slug} className="group relative grid gap-8 md:grid-cols-12 md:gap-10" data-reveal>
                <div className="relative aspect-[4/3] overflow-hidden bg-ink-2 md:col-span-6">
                  <Image
                    src={ftour.image}
                    alt={`Ftour, ${ftour.hotel}`}
                    fill
                    sizes="(min-width: 768px) 48vw, 95vw"
                    className="img-zoom object-cover"
                  />
                </div>
                <div className="flex flex-col md:col-span-5 md:col-start-8">
                  <p className="text-mist">
                    {ftour.hotel}
                    {ftour.featured && <span className="ml-3 text-clay">Notre sélection</span>}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.9rem,1.3rem+1.8vw,2.8rem)] leading-[1.06] tracking-[-0.015em]">
                    <Link href={`/ftour/${ftour.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {ftour.name}
                    </Link>
                  </h2>
                  <p className="mt-4 leading-relaxed text-mist">{ftour.description}</p>
                  <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
                    <div>
                      <dt className="text-sm text-mist">Horaires</dt>
                      <dd className="mt-1">{ftour.timing}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-mist">Tarif</dt>
                      <dd className="mt-1">{ftour.price}</dd>
                    </div>
                  </dl>
                  <span className="mt-8 inline-flex items-center gap-2 text-clay">
                    Découvrir l&apos;offre
                    <Icon name="arrowRight" size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
