import Link from "next/link";
import { Icon } from "@/components/Icon";

const columns = [
  {
    title: "Explorer",
    links: [
      { label: "Hôtels & palais", href: "/hotels" },
      { label: "Tables d'exception", href: "/gastronomie" },
      { label: "Spas & hammams", href: "/spas" },
      { label: "Ftour du Ramadan", href: "/ftour" },
    ],
  },
  {
    title: "Lire",
    links: [
      { label: "Magazine", href: "/articles" },
      { label: "Guides", href: "/guides" },
      { label: "Interviews", href: "/interviews" },
      { label: "Galerie", href: "/galerie" },
    ],
  },
  {
    title: "Le guide",
    links: [
      { label: "Notre histoire", href: "/histoire" },
      { label: "Devenir partenaire", href: "/partenariat" },
      { label: "Contact", href: "/contact" },
      { label: "Conditions générales", href: "/cgv" },
      { label: "Mentions légales", href: "/mentions-legales" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-[18ch] font-display text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-[1.08] tracking-[-0.015em]">
              Un séjour à préparer ? Nous connaissons chaque adresse.
            </p>
            <Link href="/contact" className="btn btn-ghost mt-8">
              Écrire à la conciergerie
              <Icon name="arrowRight" size={18} className="btn-arrow" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="mb-5 text-sm text-mist">{col.title}</h2>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-line text-bone/90 hover:text-bone">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-24 select-none whitespace-nowrap font-display text-[clamp(3rem,11.5vw,11rem)] leading-[0.9] tracking-[-0.03em] text-bone/[0.07]"
        >
          Marrakech
        </p>

        <div className="flex flex-col gap-3 border-t border-line py-8 text-sm text-mist md:flex-row md:items-center md:justify-between">
          <p>© {year} Hôtel de Luxe Marrakech. Tous droits réservés.</p>
          <p>Mis en avant : Palais Ronsard, membre Relais & Châteaux.</p>
        </div>
      </div>
    </footer>
  );
}
