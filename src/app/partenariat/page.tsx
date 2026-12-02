import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import SplitText from "@/components/SplitText";
import { Icon } from "@/components/Icon";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Partenariats & Collaboration | Rayonner à Marrakech",
  description:
    "Devenez partenaire du premier guide de luxe à Marrakech. Mettez en avant votre établissement auprès d'une clientèle exigeante.",
  alternates: {
    canonical: "/partenariat",
  },
});

const reasons = [
  {
    title: "Le prestige d'une sélection",
    body: "Être présenté aux côtés des adresses les plus exigeantes de la ville, comme le Palais Ronsard, signe de notre engagement qualité.",
  },
  {
    title: "Une audience de passionnés",
    body: "Des voyageurs qui préparent leur séjour à Marrakech et cherchent un palais, un riad, une table ou un spa d'exception.",
  },
  {
    title: "Une vitrine soignée",
    body: "Vos suites, vos services et vos expériences présentés en photographies et en récits, sur une plateforme pensée pour le référencement.",
  },
];

export default function PartenariatPage() {
  return (
    <>
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="Devenir partenaire"
          intro="Présentez votre établissement à une clientèle internationale en quête du meilleur de Marrakech."
          crumb={{ label: "Partenariat" }}
        />

        <section className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10 md:pb-36">
          <ol className="border-t border-line" data-reveal-group>
            {reasons.map((r) => (
              <li key={r.title} className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-10 md:py-14">
                <h2 className="font-display text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] leading-[1.1] md:col-span-6">
                  {r.title}
                </h2>
                <p className="max-w-[48ch] text-lg leading-relaxed text-mist md:col-span-5 md:col-start-8">{r.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-line bg-ink-2">
          <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
            <SplitText
              text="Prêt à nous rejoindre ?"
              className="font-display text-[clamp(2.4rem,1.4rem+3.6vw,4.5rem)] leading-[1.04] tracking-[-0.025em]"
            />
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mist" data-reveal>
              Nous collaborons avec des établissements qui partagent notre vision de l&apos;exceptionnel. Parlez-nous
              du vôtre.
            </p>
            <Link href="/contact" className="btn btn-primary mt-10" data-reveal>
              Soumettre votre dossier
              <Icon name="arrowRight" size={18} className="btn-arrow" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
