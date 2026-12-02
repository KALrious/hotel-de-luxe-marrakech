import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarkdownContent from "@/components/MarkdownContent";
import { Icon } from "@/components/Icon";

export interface Suggestion {
  href: string;
  title: string;
  meta: string;
  image: string;
}

interface DetailLayoutProps {
  hero: React.ReactNode;
  content: string;
  sidebar: React.ReactNode;
  after?: React.ReactNode;
  suggestions?: { title: string; items: Suggestion[]; all: { label: string; href: string } };
}

/** Shared body for hotel, table, spa and ftour pages. */
export default function DetailLayout({ hero, content, sidebar, after, suggestions }: DetailLayoutProps) {
  return (
    <>
      <Navbar />
      <main id="contenu">
        {hero}

        <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <MarkdownContent content={content} />
              {after}
            </div>
            <div className="lg:col-span-4 lg:col-start-9">{sidebar}</div>
          </div>
        </section>

        {suggestions && suggestions.items.length > 0 && (
          <section className="border-t border-line bg-ink-2" aria-labelledby="suggestions-title">
            <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
              <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                <h2 id="suggestions-title" className="font-display text-[clamp(2rem,1.4rem+2vw,3rem)] leading-none tracking-[-0.02em]">
                  {suggestions.title}
                </h2>
                <Link href={suggestions.all.href} className="link-line inline-flex items-center gap-2">
                  {suggestions.all.label}
                  <Icon name="arrowRight" size={18} />
                </Link>
              </div>
              <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
                {suggestions.items.map((s) => (
                  <article key={s.href} className="group relative">
                    <div className="relative aspect-[4/3] overflow-hidden bg-ink-3">
                      {s.image && (
                        <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 30vw, 90vw" className="img-zoom object-cover" />
                      )}
                    </div>
                    <h3 className="mt-5 font-display text-2xl leading-tight">
                      <Link href={s.href} className="after:absolute after:inset-0 after:content-['']">
                        {s.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-mist">{s.meta}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
