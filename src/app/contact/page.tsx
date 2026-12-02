import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Contactez-nous | Palais Ronsard & Guide Marrakech",
  description:
    "Une question ? Un projet de partenariat ? Contactez l'équipe du guide Hôtel de Luxe Marrakech et du Palais Ronsard.",
  alternates: {
    canonical: "/contact",
  },
});

const details = [
  { icon: "letter" as const, label: "Email", value: "conciergerie@palais-riads.ma", href: "mailto:conciergerie@palais-riads.ma" },
  { icon: "phone" as const, label: "Téléphone", value: "+212 (0) 524 123 456", href: "tel:+212524123456" },
  { icon: "mapPoint" as const, label: "Adresse", value: "Avenue Mohammed VI, Marrakech, Maroc" },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="contenu">
        <PageHeader
          title="Parlons de votre séjour"
          intro="Réservation, demande particulière ou simple question : la conciergerie vous répond dans les meilleurs délais."
          crumb={{ label: "Contact" }}
        />

        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-40">
          <div className="grid gap-16 border-t border-line pt-14 lg:grid-cols-12 lg:gap-10">
            <ul className="space-y-8 lg:col-span-4" data-reveal-group>
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-4">
                  <Icon name={d.icon} size={22} className="mt-1 shrink-0 text-clay" />
                  <div>
                    <p className="text-sm text-mist">{d.label}</p>
                    {d.href ? (
                      <a href={d.href} className="link-line mt-1 inline-block text-lg">
                        {d.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-lg">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="lg:col-span-7 lg:col-start-6" data-reveal>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
