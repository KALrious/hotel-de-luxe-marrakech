import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Icon } from "@/components/Icon";
import { ContentItem } from "@/lib/markdown";

interface ContentListingProps {
  title: string;
  subtitle: string;
  items: ContentItem[];
  basePath: string;
}

const formatDate = (d?: string) =>
  d && /^\d{4}-\d{2}-\d{2}/.test(d)
    ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
    : d;

export default function ContentListing({ title, subtitle, items, basePath }: ContentListingProps) {
  return (
    <>
      <Navbar />
      <main id="contenu">
        <PageHeader title={title} intro={subtitle} />

        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-40">
          {items.length === 0 ? (
            <p className="border-t border-line pt-10 text-mist">
              Aucune publication pour le moment. Revenez bientôt.
            </p>
          ) : (
            <div className="grid gap-x-10 gap-y-20 border-t border-line pt-14 md:grid-cols-2" data-reveal-group>
              {items.map((item, i) => {
                const lead = i === 0;
                return (
                  <article key={item.slug} className={`group relative ${lead ? "md:col-span-2 lg:grid lg:grid-cols-12 lg:items-end lg:gap-10" : ""}`}>
                    <div
                      className={`relative overflow-hidden bg-ink-2 ${
                        lead ? "aspect-[4/3] lg:col-span-8 lg:aspect-[16/10]" : "aspect-[4/3]"
                      }`}
                    >
                      {item.image && (
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes={lead ? "(min-width: 1024px) 60vw, 90vw" : "(min-width: 768px) 45vw, 90vw"}
                          className="img-zoom object-cover"
                        />
                      )}
                    </div>
                    <div className={lead ? "mt-6 lg:col-span-4 lg:mt-0" : "mt-6"}>
                      {item.date && <p className="text-sm text-mist">{formatDate(item.date)}</p>}
                      <h2
                        className={`mt-3 font-display leading-[1.1] tracking-[-0.015em] ${
                          lead ? "text-[clamp(2rem,1.4rem+2vw,3rem)]" : "text-[1.9rem]"
                        }`}
                      >
                        <Link href={`${basePath}/${item.slug}`} className="after:absolute after:inset-0 after:content-['']">
                          {item.title}
                        </Link>
                      </h2>
                      <p className="mt-4 max-w-[52ch] leading-relaxed text-mist">{item.description}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-clay">
                        Lire
                        <Icon name="arrowRight" size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
