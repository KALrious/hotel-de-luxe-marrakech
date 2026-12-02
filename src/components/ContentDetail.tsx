import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SplitText from "@/components/SplitText";
import MarkdownContent from "@/components/MarkdownContent";
import { Icon } from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import type { ContentItem } from "@/lib/markdown";

interface ContentDetailProps {
  slug: string;
  type: "articles" | "interviews" | "guides";
}

const sectionLabel: Record<ContentDetailProps["type"], string> = {
  articles: "Magazine",
  interviews: "Interviews",
  guides: "Guides",
};

export default async function ContentDetail({ slug, type }: ContentDetailProps) {
  const fullPath = path.join(process.cwd(), "content", type, `${slug}.md`);
  if (!fs.existsSync(fullPath)) notFound();

  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));
  const date =
    typeof data.date === "string" && /^\d{4}-\d{2}-\d{2}/.test(data.date)
      ? new Date(data.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
      : data.date;

  const item = { ...data, slug, content } as ContentItem;
  const pagePath = `/${type}/${slug}`;

  return (
    <>
      <JsonLd
        data={[
          articleSchema(item, pagePath),
          breadcrumbSchema([
            { name: sectionLabel[type], path: `/${type}` },
            { name: data.title, path: pagePath },
          ]),
        ]}
      />
      <Navbar />
      <main id="contenu">
        <header data-hero className="pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5rem)]">
          <div className="mx-auto max-w-[1100px] px-5 md:px-10">
            <nav aria-label="Fil d'Ariane" data-hero-in className="mb-8 text-sm text-mist">
              <Link href={`/${type}`} className="link-line inline-flex items-center gap-2 hover:text-bone">
                <Icon name="arrowRight" size={16} className="rotate-180" />
                {sectionLabel[type]}
              </Link>
              {date && (
                <time dateTime={typeof data.date === "string" ? data.date : undefined} className="ml-4 border-l border-line pl-4">
                  {date}
                </time>
              )}
            </nav>
            <SplitText
              as="h1"
              text={data.title}
              className="font-display text-[clamp(2.5rem,1.4rem+4.4vw,5.25rem)] leading-[1.04] tracking-[-0.025em]"
            />
            {data.description && (
              <p data-hero-in className="mt-8 max-w-[60ch] text-xl leading-relaxed text-mist">
                {data.description}
              </p>
            )}
          </div>
          {data.image && (
            <div data-hero-media className="relative mx-auto mt-14 aspect-[16/9] max-w-[1440px] overflow-hidden md:mt-20 md:aspect-[21/9]">
              <div data-hero-parallax className="absolute inset-[-8%_0]">
                <Image src={data.image} alt={data.imageAlt ?? data.title} fill priority sizes="100vw" className="object-cover" />
              </div>
            </div>
          )}
        </header>

        <article className="mx-auto max-w-[1100px] px-5 py-20 md:px-10 md:py-28">
          <MarkdownContent content={content} className="mx-auto" />
        </article>
      </main>
      <Footer />
    </>
  );
}
