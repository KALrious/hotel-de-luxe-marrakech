import Image from "next/image";
import Link from "next/link";
import SplitText from "@/components/SplitText";
import { Stars } from "@/components/HotelCard";
import { Icon } from "@/components/Icon";

interface HeroDetailProps {
  title: string;
  subtitle?: string;
  image: string;
  /** Alt text for the hero photo; defaults to the title, location and subtitle. */
  imageAlt?: string;
  stars?: number;
  location?: string;
  category?: string;
  parent: { label: string; href: string };
}

/** Detail page opener: full-bleed photograph, title set low on the frame. */
export default function HeroDetail({ title, subtitle, image, imageAlt, stars, location, category, parent }: HeroDetailProps) {
  return (
    <section data-hero className="relative flex min-h-[88svh] items-end overflow-hidden">
      <div data-hero-media className="absolute inset-0 bg-ink-2">
        <div data-hero-parallax className="absolute inset-[-6%_0]">
          {image && (
            <Image
              src={image}
              alt={imageAlt ?? [title, subtitle, location ?? "Marrakech"].filter(Boolean).join(", ")}
              fill
              priority sizes="100vw" className="object-cover" />
          )}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.165_0.018_168)_0%,oklch(0.165_0.018_168/0.55)_38%,oklch(0.165_0.018_168/0.1)_70%,oklch(0.165_0.018_168/0.45)_100%)]" />
      </div>

      <div className="relative z-[var(--z-raised)] mx-auto w-full max-w-[1440px] px-5 pb-14 md:px-10 md:pb-20">
        <nav aria-label="Fil d'Ariane" data-hero-in className="mb-6 text-sm text-mist">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="link-line hover:text-bone">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={parent.href} className="link-line hover:text-bone">
                {parent.label}
              </Link>
            </li>
          </ol>
        </nav>

        <SplitText
          as="h1"
          text={title}
          className="max-w-[16ch] font-display text-[clamp(2.6rem,1.4rem+5vw,6rem)] leading-[1.02] tracking-[-0.025em]"
        />

        <div data-hero-in className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-mist">
          {stars ? <Stars count={stars} size={14} /> : null}
          {subtitle && <span className="text-bone">{subtitle}</span>}
          {location && (
            <span className="flex items-center gap-2">
              <Icon name="mapPoint" size={18} />
              {location}
            </span>
          )}
          {category && <span>{category}</span>}
        </div>
      </div>
    </section>
  );
}
