import JsonLd from "@/components/JsonLd";
import { collectionSchema } from "@/lib/schema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Icon } from "@/components/Icon";
import { getRestaurants } from "@/lib/markdown";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Gastronomie & Tables d'Exception à Marrakech",
  description:
    "Explorez les meilleures adresses gastronomiques de Marrakech. Du potager bio du Palais Ronsard aux tables impériales de la ville.",
  alternates: {
    canonical: "/gastronomie",
  },
});

export default function GastronomiePage() {
  const restaurants = getRestaurants();

  return (
    <>
      <JsonLd
        data={collectionSchema(
          { name: "Restaurants gastronomiques à Marrakech", path: "/gastronomie" },
          restaurants.map((h) => ({ name: h.name, path: `/gastronomie/${h.slug}` })),
        )}
      />
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="Tables d'exception"
          intro="Du potager bio du Palais Ronsard aux grandes tables impériales de la médina."
          crumb={{ label: "Gastronomie" }}
        />

        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-40">
          <div className="grid gap-x-8 gap-y-20 border-t border-line pt-14 md:grid-cols-2" data-reveal-group>
            {restaurants.map((rest, i) => (
              <article key={rest.slug} className={`group relative ${i % 2 ? "md:mt-28" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
                  {rest.image && (
                    <Image
                      src={rest.image}
                      alt={`${rest.name}, ${rest.hotel}`}
                      fill
                      sizes="(min-width: 768px) 45vw, 95vw"
                      className="img-zoom object-cover"
                    />
                  )}
                </div>
                <div className="mt-6">
                  <p className="text-sm text-mist">
                    {rest.cuisine} <span aria-hidden="true">/</span> {rest.hotel}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.8rem,1.3rem+1.4vw,2.6rem)] leading-[1.08] tracking-[-0.015em]">
                    <Link href={`/gastronomie/${rest.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {rest.name}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-[52ch] leading-relaxed text-mist">{rest.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-clay">
                    Découvrir la table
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
