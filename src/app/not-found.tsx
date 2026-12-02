import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Page introuvable | Hôtel de Luxe Marrakech",
  robots: { index: false },
};

const links = [
  { label: "Les hôtels de luxe", href: "/hotels" },
  { label: "Les tables", href: "/gastronomie" },
  { label: "Les spas", href: "/spas" },
  { label: "Le magazine", href: "/articles" },
  { label: "Contacter la conciergerie", href: "/contact" },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="Cette page s'est égarée"
          intro="L'adresse demandée n'existe pas ou a changé. Voici de quoi reprendre la visite."
          crumb={{ label: "Page introuvable" }}
        />
        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-40">
          <ul className="max-w-[48ch] border-t border-line">
            {links.map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link href={l.href} className="group flex items-center justify-between py-5 font-display text-2xl">
                  {l.label}
                  <Icon
                    name="arrowRight"
                    size={22}
                    className="text-mist transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-clay"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
