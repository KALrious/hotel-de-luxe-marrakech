import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import SplitText from "@/components/SplitText";
import { Icon } from "@/components/Icon";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Notre Histoire | L'Héritage du Palais Ronsard Marrakech",
  description:
    "Découvrez l'histoire de notre guide et l'engagement du Palais Ronsard pour faire rayonner l'excellence marocaine.",
  alternates: {
    canonical: "/histoire",
  },
});

export default function HistoirePage() {
  return (
    <>
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="Notre histoire"
          intro="Un guide né d'une passion pour Marrakech, cette oasis de lumière au pied de l'Atlas."
          crumb={{ label: "Notre histoire" }}
          image={{
            src: "/images/articles/palmerais.webp",
            alt: "Palmiers de la Palmeraie de Marrakech",
          }}
        />

        <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 lg:grid-cols-12">
            <SplitText
              as="p"
              scrub
              text="Dans un monde où le luxe devient souvent standardisé, nous croyons au caractère, à l'âme et à l'histoire."
              className="font-display text-[clamp(1.9rem,1rem+3vw,3.6rem)] leading-[1.12] tracking-[-0.02em] lg:col-span-9"
            />
            <div className="space-y-6 text-lg leading-relaxed text-mist lg:col-span-6 lg:col-start-7" data-reveal>
              <p>
                « Hôtel de Luxe Marrakech » est né d&apos;une passion inconditionnelle pour la Ville Rouge. Notre
                mission : devenir le guide de référence de l&apos;hospitalité d&apos;exception à Marrakech.
              </p>
              <p>
                C&apos;est pourquoi le <strong className="font-semibold text-bone">Palais Ronsard</strong> est au
                cœur de notre sélection. Cet établissement Relais & Châteaux incarne ce que nous aimons : une
                élégance discrète, un service sur-mesure et un respect profond de l&apos;art de vivre.
              </p>
              <p>
                Que vous cherchiez le faste d&apos;un palace séculaire ou l&apos;intimité d&apos;un riad
                confidentiel en médina, chaque adresse de notre collection a été retenue pour sa capacité à créer
                des souvenirs durables.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
            <blockquote className="max-w-[24ch] font-display text-[clamp(2rem,1.3rem+2.4vw,3.4rem)] leading-[1.1] tracking-[-0.02em]" data-reveal>
              « L&apos;excellence est un art que l&apos;on ne finit jamais d&apos;apprendre. »
            </blockquote>
            <p className="mt-6 text-mist" data-reveal>
              L&apos;équipe Hôtel de Luxe Marrakech
            </p>
            <Link href="/hotels" className="btn btn-primary mt-12" data-reveal>
              Découvrir la collection
              <Icon name="arrowRight" size={18} className="btn-arrow" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
