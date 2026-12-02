import JsonLd from "@/components/JsonLd";
import { collectionSchema } from "@/lib/schema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import SplitText from "@/components/SplitText";
import { Icon } from "@/components/Icon";
import { getSpas } from "@/lib/markdown";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Spas de Luxe à Marrakech | Sanctuaires de Sérénité",
  description:
    "Les meilleurs spas et hammams de luxe à Marrakech pour une expérience de détente absolue et de soins orientaux raffinés.",
  alternates: {
    canonical: "/spas",
  },
});

export default function SpasPage() {
  const spas = getSpas();

  return (
    <>
      <JsonLd
        data={collectionSchema(
          { name: "Spas de luxe à Marrakech", path: "/spas" },
          spas.map((h) => ({ name: h.name, path: `/spas/${h.slug}` })),
        )}
      />
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="Spas et hammams"
          intro="Les sanctuaires de Marrakech où le rituel du hammam rencontre les soins les plus raffinés."
          crumb={{ label: "Spas" }}
        />

        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-40">
          <div className="space-y-28 border-t border-line pt-14 md:space-y-40">
            {spas.map((spa, idx) => (
              <article key={spa.slug} className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
                <div className={`lg:col-span-7 ${idx % 2 ? "lg:order-2 lg:col-start-6" : ""}`}>
                  <div data-reveal-img className="relative aspect-[4/3] overflow-hidden bg-ink-2">
                    <Image
                      src={spa.image}
                      alt={`${spa.name}, ${spa.hotel}`}
                      fill
                      sizes="(min-width: 1024px) 55vw, 95vw"
                      className="img-zoom object-cover"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-4 ${idx % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
                  <p data-reveal className="text-mist">{spa.hotel}</p>
                  <SplitText
                    text={spa.name}
                    className="mt-3 font-display text-[clamp(2rem,1.4rem+2vw,3rem)] leading-[1.06] tracking-[-0.02em]"
                  />
                  <p data-reveal className="mt-5 leading-relaxed text-mist">
                    {spa.description}
                  </p>
                  {spa.highlights?.length > 0 && (
                    <ul data-reveal className="mt-8 space-y-3 border-t border-line pt-6">
                      {spa.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-3">
                          <Icon name="leaf" size={18} className="shrink-0 text-clay" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link data-reveal href={`/spas/${spa.slug}`} className="btn btn-ghost mt-10">
                    Découvrir le spa
                    <Icon name="arrowRight" size={18} className="btn-arrow" />
                  </Link>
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
