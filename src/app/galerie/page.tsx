import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Image from "next/image";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Galerie Photos | L'Esprit du Palais Ronsard en Images",
  description:
    "Explorez notre galerie photos pour découvrir l'architecture, les jardins et l'atmosphère unique de Marrakech et du Palais Ronsard.",
  alternates: {
    canonical: "/galerie",
  },
});

// Real photographs from the site's library. Spans compose an editorial wall.
const images = [
  {
    src: "/images/hotels/palais-ronsard-hero.webp",
    title: "La piscine au crépuscule",
    alt: "Piscine du Palais Ronsard entourée d'arcades et de lanternes",
    col: "md:col-span-7",
    ratio: "aspect-square",
  },
  {
    src: "/images/hotels/palais-ronsard/le-spa-du-palais-ronsard-relais-chateau.webp",
    title: "Le spa du Palais Ronsard",
    alt: "Le spa du Palais Ronsard",
    col: "md:col-span-5 md:mt-24",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/hotels/palais-ronsard/le-relais-et-cahteaux-palais-ronsard-au-coucher-de-soleil.webp",
    title: "La façade à la nuit tombée",
    alt: "Façade du Palais Ronsard illuminée au coucher du soleil",
    col: "md:col-span-12",
    ratio: "aspect-[16/9] md:aspect-[21/9]",
  },
  {
    src: "/images/hotels/palais-ronsard/restaurant-le-jardin-d-hiver-relais-chateau.webp",
    title: "Le Jardin d'Hiver",
    alt: "Salle du restaurant Le Jardin d'Hiver",
    col: "md:col-span-5",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/hotels/palais-ronsard/restaurant-le-verger-relais-chateau.webp",
    title: "Le Verger",
    alt: "Terrasse du restaurant Le Verger dans les jardins",
    col: "md:col-span-7 md:mt-32",
    ratio: "aspect-[4/3]",
  },
  {
    src: "/images/hotels/l-art-de-vivre.webp",
    title: "Un patio de zellige",
    alt: "Patio marocain avec bassin de zellige vert et arcades sculptées",
    col: "md:col-span-8",
    ratio: "aspect-[5/4]",
  },
  {
    src: "/images/articles/palmerais.webp",
    title: "La Palmeraie",
    alt: "Palmiers de la Palmeraie de Marrakech",
    col: "md:col-span-4 md:mt-40",
    ratio: "aspect-[3/4]",
  },
];

export default function GaleriePage() {
  return (
    <>
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="Galerie"
          intro="Jardins, patios, tables et lumières du soir : l'esprit de Marrakech en images."
          crumb={{ label: "Galerie" }}
        />

        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-40">
          <div className="grid gap-x-8 gap-y-14 border-t border-line pt-14 md:grid-cols-12">
            {images.map((img) => (
              <figure key={img.src} className={img.col}>
                <div data-reveal-img className={`relative overflow-hidden bg-ink-2 ${img.ratio}`}>
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 60vw, 95vw" className="object-cover" />
                </div>
                <figcaption className="mt-4 text-sm text-mist">{img.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
