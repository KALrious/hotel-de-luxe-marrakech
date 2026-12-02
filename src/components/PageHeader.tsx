import Image from "next/image";
import Link from "next/link";
import SplitText from "@/components/SplitText";

interface PageHeaderProps {
  title: string;
  intro?: string;
  crumb?: { label: string; href?: string };
  image?: { src: string; alt: string };
  children?: React.ReactNode;
}

/** Listing / info page opener: breadcrumb, word-split title, intro, optional wide image. */
export default function PageHeader({ title, intro, crumb, image, children }: PageHeaderProps) {
  return (
    <section data-hero className="pt-[calc(var(--nav-h)+3.5rem)] md:pt-[calc(var(--nav-h)+5.5rem)]">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <nav aria-label="Fil d'Ariane" data-hero-in className="mb-8 text-sm text-mist">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="link-line hover:text-bone">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            {crumb?.href ? (
              <>
                <li>
                  <Link href={crumb.href} className="link-line hover:text-bone">
                    {crumb.label}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-bone">
                  {title}
                </li>
              </>
            ) : (
              <li aria-current="page" className="text-bone">
                {crumb?.label ?? title}
              </li>
            )}
          </ol>
        </nav>

        <div className="grid gap-8 pb-14 md:pb-20 lg:grid-cols-12 lg:items-end">
          <SplitText
            as="h1"
            text={title}
            className="font-display text-[clamp(2.75rem,1.5rem+5vw,6rem)] leading-[1.02] tracking-[-0.025em] lg:col-span-8"
          />
          {intro && (
            <p data-hero-in className="max-w-[46ch] text-lg leading-relaxed text-mist lg:col-span-4 lg:pb-3">
              {intro}
            </p>
          )}
        </div>
        {children && <div data-hero-in className="pb-14 md:pb-20">{children}</div>}
      </div>

      {image && (
        <div data-hero-media className="relative mx-auto aspect-[16/9] max-h-[78vh] w-full overflow-hidden md:aspect-[21/9]">
          <div data-hero-parallax className="absolute inset-[-8%_0]">
            <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      )}
    </section>
  );
}
