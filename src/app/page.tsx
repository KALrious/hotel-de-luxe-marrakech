import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HotelCard from "@/components/HotelCard";
import BookingEngine from "@/components/BookingEngine";
import SplitText from "@/components/SplitText";
import IndexList, { type IndexItem } from "@/components/IndexList";
import { Icon } from "@/components/Icon";
import { getHotels, getFtours, getRestaurants, getSpas } from "@/lib/markdown";
import { getRelAttributes, withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Hôtel de Luxe Marrakech | Le Guide d'Exception & Réservation",
  description:
    "Découvrez les plus beaux hôtels et palais de Marrakech. Guide exclusif, réservations en direct et sélection raffinée par le Palais Ronsard.",
  alternates: {
    canonical: "/",
  },
});

const shell = "mx-auto max-w-[1440px] px-5 md:px-10";

export default function Home() {
  const hotels = getHotels();
  const ronsard = hotels.find((h) => h.slug === "palais-ronsard") ?? hotels.find((h) => h.featured) ?? hotels[0];
  const ftours = getFtours();
  const featuredFtour = ftours.find((f) => f.featured) ?? ftours[0];
  const otherFtours = ftours.filter((f) => f !== featuredFtour);

  const index: IndexItem[] = [
    ...getRestaurants().map((r) => ({
      href: `/gastronomie/${r.slug}`,
      name: r.name,
      place: r.hotel,
      kind: "Table",
      image: r.image,
    })),
    ...getSpas().map((s) => ({
      href: `/spas/${s.slug}`,
      name: s.name,
      place: s.hotel,
      kind: "Spa",
      image: s.image,
    })),
  ];

  return (
    <>
      <Navbar />
      <main id="contenu">
        {/* Hero */}
        <section data-hero className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
          <div data-hero-media className="absolute inset-0 bg-ink-2">
            <div data-hero-parallax className="absolute inset-[-6%_0]">
              <Image
                src="/images/hotels/palais-ronsard/le-relais-et-cahteaux-palais-ronsard-au-coucher-de-soleil.webp"
                alt="La façade du Palais Ronsard illuminée au crépuscule, bordée de palmiers, dans la Palmeraie de Marrakech"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.165_0.018_168)_4%,oklch(0.165_0.018_168/0.7)_34%,oklch(0.165_0.018_168/0.05)_66%,oklch(0.165_0.018_168/0.5)_100%)]" />
          </div>

          <div className={`relative z-[var(--z-raised)] w-full ${shell} pb-8 pt-[calc(var(--nav-h)+4rem)] md:pb-10`}>
            <SplitText
              as="h1"
              text="Les plus beaux *hôtels de luxe* de Marrakech"
              className="max-w-[14ch] font-display text-[clamp(3rem,1.2rem+6.6vw,6rem)] leading-[0.98] tracking-[-0.03em]"
            />

            <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:items-end">
              <p data-hero-in className="max-w-[44ch] text-lg leading-relaxed text-bone/85 lg:col-span-5">
                Palais, riads et resorts, de la Palmeraie à la médina : une sélection commentée pour
                choisir l&apos;adresse qui vous ressemble.
              </p>
              <div data-hero-in className="flex flex-wrap gap-3 lg:col-span-7 lg:justify-end">
                <Link href="#collection" className="btn btn-primary">
                  Explorer la collection
                  <Icon name="arrowRight" size={18} className="btn-arrow" />
                </Link>
                <Link href={`/hotels/${ronsard.slug}`} className="btn btn-ghost">
                  Le Palais Ronsard
                </Link>
              </div>
            </div>

            <div data-hero-in className="mt-10 md:mt-14">
              <BookingEngine />
            </div>
          </div>
        </section>

        {/* Manifesto */}
        <section className={`${shell} py-28 md:py-44`}>
          <div className="grid gap-10 lg:grid-cols-12">
            <SplitText
              as="p"
              scrub
              text="Marrakech ne se visite pas, elle se vit. Entre les murs ocre de la médina et les jardins secrets de la Palmeraie, voici les palais, les tables et les spas qui en donnent la pleine mesure."
              className="font-display text-[clamp(1.9rem,1rem+3.2vw,4rem)] leading-[1.12] tracking-[-0.02em] lg:col-span-10"
            />
            <div data-reveal className="lg:col-span-4 lg:col-start-9">
              <p className="leading-relaxed text-mist">
                Chaque adresse de ce guide a été choisie pour son caractère, son service et sa façon
                singulière de recevoir.
              </p>
              <Link href="/histoire" className="link-line mt-4 inline-flex items-center gap-2 text-bone">
                Lire notre histoire
                <Icon name="arrowRight" size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Palais Ronsard */}
        <section className={`${shell} pb-28 md:pb-44`} aria-labelledby="ronsard-title">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="relative lg:col-span-7">
              <div data-reveal-img className="relative aspect-[4/5] overflow-hidden bg-ink-2 md:aspect-square">
                <Image
                  src="/images/hotels/palais-ronsard-hero.webp"
                  alt="La piscine du Palais Ronsard bordée d'arcades, de bougainvilliers et de lanternes allumées"
                  fill
                  sizes="(min-width: 1024px) 55vw, 95vw"
                  className="object-cover"
                />
              </div>
              <div
                data-reveal-img
                className="relative -mt-24 ml-auto aspect-[4/3] w-[52%] overflow-hidden border-[6px] border-ink bg-ink-2 md:-mt-40 lg:-mr-16 lg:w-[46%]"
              >
                <Image
                  src="/images/hotels/palais-ronsard/le-spa-du-palais-ronsard-relais-chateau.webp"
                  alt="Le spa du Palais Ronsard"
                  fill
                  sizes="(min-width: 1024px) 26vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 lg:pt-16">
              <p data-reveal className="text-clay">Notre adresse de cœur</p>
              <SplitText
                id="ronsard-title"
                text="Palais Ronsard, une parenthèse dans la Palmeraie"
                className="mt-4 font-display text-[clamp(2.2rem,1.4rem+2.6vw,3.6rem)] leading-[1.05] tracking-[-0.02em]"
              />
              <p data-reveal className="mt-6 leading-relaxed text-mist">
                Membre Relais & Châteaux, le Palais Ronsard rend hommage aux années 30 : jardins
                méditerranéens, oliviers centenaires et vingt-sept résidences privées, chacune ouverte sur
                une terrasse.
              </p>

              <dl data-reveal className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8">
                {[
                  ["Chambres et suites", "27"],
                  ["Spa", "200 m²"],
                  ["Distinction", "Clé Michelin 2025"],
                  ["Collection", "Relais & Châteaux"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-mist">{k}</dt>
                    <dd className="mt-1 font-display text-xl leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>

              <div data-reveal className="mt-10 flex flex-wrap gap-3">
                <Link href={`/hotels/${ronsard.slug}`} className="btn btn-primary">
                  Découvrir le palais
                  <Icon name="arrowRight" size={18} className="btn-arrow" />
                </Link>
                <a href={ronsard.bookingUrl} target="_blank" rel={getRelAttributes(ronsard.bookingUrl)} className="btn btn-ghost">
                  Réserver en direct
                  <Icon name="arrowUpRight" size={18} />
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Collection rail */}
        <section
          id="collection"
          data-hscroll
          aria-labelledby="collection-title"
          className="scroll-mt-0 border-y border-line bg-ink-2 py-20 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-16"
        >
          <div className={`${shell} mb-10 flex w-full flex-wrap items-end justify-between gap-6 md:mb-14 lg:mb-10`}>
            <div>
              <SplitText
                id="collection-title"
                text="La collection"
                className="font-display text-[clamp(2.4rem,1.4rem+3.4vw,4.5rem)] leading-none tracking-[-0.025em]"
              />
              <p data-reveal className="mt-4 text-mist">
                {hotels.length} palais et resorts, de la médina à la route de l&apos;Atlas.
              </p>
            </div>
            <Link href="/hotels" className="link-line inline-flex items-center gap-2 text-bone">
              Voir toute la collection
              <Icon name="arrowRight" size={18} />
            </Link>
          </div>

          <div
            data-hscroll-track
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 md:gap-8 md:px-10"
          >
            {hotels.map((hotel) => (
              <div key={hotel.slug} className="w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[min(24vw,380px,calc((100svh-400px)*0.8))]">
                <HotelCard hotel={hotel} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 44vw, 78vw" />
              </div>
            ))}
            <Link
              href="/hotels"
              className="group flex w-[60vw] shrink-0 snap-start flex-col justify-between border border-line p-8 transition-colors hover:border-clay sm:w-[34vw] lg:w-[min(18vw,280px,calc((100svh-400px)*0.6))]"
            >
              <span className="font-display text-3xl leading-tight">Toute la collection</span>
              <Icon name="arrowRight" size={32} className="text-clay transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </div>
        </section>

        {/* Tables & spas */}
        <section className={`${shell} py-28 md:py-44`} aria-labelledby="tables-title">
          <div className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-12">
            <SplitText
              id="tables-title"
              text="Tables et rituels de bien-être"
              className="font-display text-[clamp(2.4rem,1.4rem+3.4vw,4.5rem)] leading-[1.02] tracking-[-0.025em] lg:col-span-7"
            />
            <p data-reveal className="max-w-[44ch] leading-relaxed text-mist lg:col-span-4 lg:col-start-9 lg:self-end">
              Cuisine du potager, haute gastronomie marocaine, hammams et soins signatures : les adresses à
              réserver pendant votre séjour, même si vous dormez ailleurs.
            </p>
          </div>
          <IndexList items={index} />
        </section>

        {/* Ftour */}
        {featuredFtour && (
          <section className="border-t border-line" aria-labelledby="ftour-title">
            <div className={`${shell} grid gap-12 py-28 md:py-40 lg:grid-cols-12 lg:gap-10`}>
              <div className="lg:col-span-5 lg:pt-10">
                <p data-reveal className="flex items-center gap-2 text-clay">
                  <Icon name="moon" size={18} />
                  Ramadan{featuredFtour.ramadanDates ? `, ${featuredFtour.ramadanDates}` : ""}
                </p>
                <SplitText
                  id="ftour-title"
                  text="Le ftour, dans les plus beaux jardins de la ville"
                  className="mt-4 font-display text-[clamp(2.2rem,1.4rem+2.6vw,3.6rem)] leading-[1.05] tracking-[-0.02em]"
                />
                <p data-reveal className="mt-6 leading-relaxed text-mist">
                  {featuredFtour.description}
                </p>

                <div data-reveal className="mt-10 border-t border-line pt-8">
                  <h3 className="font-display text-2xl">{featuredFtour.name}</h3>
                  <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
                    <div>
                      <dt className="text-sm text-mist">Horaires</dt>
                      <dd className="mt-1">{featuredFtour.timing}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-mist">Tarif</dt>
                      <dd className="mt-1">{featuredFtour.price}</dd>
                    </div>
                  </dl>
                  <Link href={`/ftour/${featuredFtour.slug}`} className="btn btn-primary mt-8">
                    Voir le menu et réserver
                    <Icon name="arrowRight" size={18} className="btn-arrow" />
                  </Link>
                </div>

                {otherFtours.length > 0 && (
                  <ul data-reveal className="mt-14 border-t border-line">
                    {otherFtours.map((f) => (
                      <li key={f.slug} className="border-b border-line">
                        <Link href={`/ftour/${f.slug}`} className="group flex items-center justify-between gap-6 py-5">
                          <span>
                            <span className="block text-bone">{f.name}</span>
                            <span className="mt-1 block text-sm text-mist">{f.price}</span>
                          </span>
                          <Icon name="arrowRight" size={20} className="shrink-0 text-mist transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-clay" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <div data-reveal-img className="relative aspect-[4/5] overflow-hidden bg-ink-2 lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
                  <Image
                    src={featuredFtour.image}
                    alt={`Table du ftour, ${featuredFtour.hotel}`}
                    fill
                    sizes="(min-width: 1024px) 45vw, 95vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Magazine */}
        <section className="border-t border-line" aria-labelledby="mag-title">
          <div className={`${shell} grid gap-12 py-28 md:py-40 lg:grid-cols-12 lg:gap-10`}>
            <div className="relative overflow-hidden lg:col-span-7">
              <div data-reveal-img className="relative aspect-[5/4] overflow-hidden bg-ink-2">
                <div data-parallax="6" className="absolute inset-[-8%_0]">
                  <Image
                    src="/images/hotels/l-art-de-vivre.webp"
                    alt="Patio marocain avec bassin de zellige vert, arcades sculptées et palmier"
                    fill
                    sizes="(min-width: 1024px) 55vw, 95vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-10 lg:col-span-4 lg:col-start-9">
              <div>
                <SplitText
                  id="mag-title"
                  text="L'art de vivre, raconté"
                  className="font-display text-[clamp(2.2rem,1.4rem+2.6vw,3.6rem)] leading-[1.05] tracking-[-0.02em]"
                />
                <p data-reveal className="mt-6 leading-relaxed text-mist">
                  Les secrets de la Palmeraie, le shopping de luxe, les rencontres avec ceux qui font
                  l&apos;hospitalité marrakchie.
                </p>
              </div>
              <ul className="border-t border-line" data-reveal-group>
                {[
                  { label: "Magazine", href: "/articles" },
                  { label: "Guides", href: "/guides" },
                  { label: "Interviews", href: "/interviews" },
                  { label: "Galerie", href: "/galerie" },
                ].map((l) => (
                  <li key={l.href} className="border-b border-line">
                    <Link href={l.href} className="group flex items-center justify-between py-5 font-display text-2xl">
                      {l.label}
                      <Icon name="arrowRight" size={22} className="text-mist transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-clay" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="relative overflow-hidden" aria-labelledby="cta-title">
          <div className="absolute inset-0">
            <div data-parallax="8" className="absolute inset-[-10%_0]">
              <Image
                src="/images/hotels/palais-ronsard/restaurant-le-verger-relais-chateau.webp"
                alt=""
                fill
                sizes="100vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-ink/70" />
          </div>
          <div className={`relative z-[var(--z-raised)] ${shell} py-32 md:py-48`}>
            <SplitText
              id="cta-title"
              text="Votre séjour commence au *Palais Ronsard*"
              className="max-w-[16ch] font-display text-[clamp(2.6rem,1.4rem+4.6vw,5.5rem)] leading-[1.02] tracking-[-0.025em]"
            />
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <a href={ronsard.bookingUrl} target="_blank" rel={getRelAttributes(ronsard.bookingUrl)} className="btn btn-primary">
                Réserver au Palais Ronsard
                <Icon name="arrowUpRight" size={18} />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
              <Link href="/contact" className="btn btn-ghost">
                Parler à la conciergerie
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
