import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Metadata } from 'next';
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
    title: "Conditions Générales de Vente | Guide Marrakech Luxury",
    description: "Consultez les conditions générales de vente et de réservation de notre guide des hôtels de luxe à Marrakech.",
    alternates: {
        canonical: '/cgv',
    },
});

export default function CGVPage() {
    return (
        <>
            <Navbar />
            <main id="contenu">

            <section className="pb-28 pt-[calc(var(--nav-h)+4rem)] md:pt-[calc(var(--nav-h)+6rem)]">
                <div className="mx-auto max-w-[860px] px-5 md:px-10">
                    <h1 className="mb-14 border-b border-line pb-10 font-display text-[clamp(2.5rem,1.5rem+3.5vw,4.5rem)] leading-[1.04] tracking-[-0.025em]">
                        Conditions Générales de Vente
                    </h1>

                    <div className="longform prose max-w-none space-y-12">
                        <section>
                            <h2 className="!mt-0">1. Préambule</h2>
                            <p>
                                Les présentes Conditions Générales de Vente (ci-après « CGV ») s’appliquent à toute consultation ou utilisation du site internet de <strong>Hôtel de Luxe Marrakech</strong>. Le site est un guide d’information et de recommandation d’établissements hôteliers de luxe à Marrakech.
                            </p>
                        </section>

                        <section>
                            <h2 className="!mt-0">2. Services et Réservations</h2>
                            <p className="mb-4">
                                Hôtel de Luxe Marrakech propose un service gratuit d’information. Nous ne sommes pas une agence de voyage ni un système de réservation directe.
                            </p>
                            <ul className="list-disc pl-6 space-y-4 ">
                                <li><strong>Intermédiation :</strong> Les liens de réservation présents sur le site redirigent l’utilisateur vers les sites officiels des établissements ou vers des plateformes de réservation partenaires.</li>
                                <li><strong>Contrat :</strong> Tout contrat de réservation est conclu directement entre l’utilisateur et l’établissement concerné. Hôtel de Luxe Marrakech ne saurait être tenu responsable des conditions de séjour ou d’annulation propres à chaque partenaire.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="!mt-0">3. Responsabilité</h2>
                            <p>
                                Bien que nous apportions le plus grand soin à la vérification des informations publiées, Hôtel de Luxe Marrakech ne peut garantir l’exactitude, l’exhaustivité ou l’actualité des tarifs, disponibilités et descriptions fournis par les établissements tiers.
                            </p>
                        </section>

                        <section>
                            <h2 className="!mt-0">4. Propriété Intellectuelle</h2>
                            <p>
                                L’ensemble du site (structure, textes, photographies, logos) est protégé par le droit d’auteur. Toute reproduction, même partielle, sans autorisation préalable écrite est strictement interdite et constitue une contrefaçon.
                            </p>
                        </section>

                        <section>
                            <h2 className="!mt-0">5. Protection des Données Personnel</h2>
                            <p>
                                Hôtel de Luxe Marrakech s’engage à respecter la confidentialité de vos données conformément au RGPD. Les informations collectées via nos formulaires de contact sont utilisées exclusivement pour répondre à vos demandes et ne sont jamais cédées à des tiers sans votre consentement explicite.
                            </p>
                        </section>

                        <section>
                            <h2 className="!mt-0">6. Modification des Conditions</h2>
                            <p>
                                Nous nous réservons le droit de modifier les présentes CGV à tout moment. Les utilisateurs sont invités à les consulter régulièrement.
                            </p>
                        </section>

                        <div className="pt-12 border-t border-line text-sm text-mist">
                            Dernière mise à jour : Janvier 2026
                        </div>
                    </div>
                </div>
            </section>

            </main>

            <Footer />
        </>
    );
}
