import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Metadata } from 'next';
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
    title: "Mentions Légales | Hôtel de Luxe Marrakech",
    description: "Informations légales concernant l’éditeur du site et les conditions d’utilisation du guide Hôtel de Luxe Marrakech.",
    alternates: {
        canonical: '/mentions-legales',
    },
});

export default function MentionsLegalesPage() {
    return (
        <>
            <Navbar />
            <main id="contenu">

            <section className="pb-28 pt-[calc(var(--nav-h)+4rem)] md:pt-[calc(var(--nav-h)+6rem)]">
                <div className="mx-auto max-w-[860px] px-5 md:px-10">
                    <h1 className="mb-14 border-b border-line pb-10 font-display text-[clamp(2.5rem,1.5rem+3.5vw,4.5rem)] leading-[1.04] tracking-[-0.025em]">
                        Mentions Légales
                    </h1>

                    <div className="longform prose max-w-none space-y-12">
                        <section>
                            <h2 className="!mt-0">1. Éditeur du Site</h2>
                            <p>
                                Le site <strong>Hôtel de Luxe Marrakech</strong> est édité par :<br />
                                Gautier Digital<br />
                                13 rue de la paix<br />
                                13000 Aix-en-Provence<br />
                            </p>
                        </section>

                        <section>
                            <h2 className="!mt-0">2. Hébergement</h2>
                            <p>
                                Le site est hébergé par :<br />
                                <strong>Vercel Inc.</strong><br />
                                440 N Barranca Ave #4133<br />
                                Covina, CA 91723<br />
                                États-Unis
                            </p>
                        </section>

                        <section>
                            <h2 className="!mt-0">3. Propriété Intellectuelle</h2>
                            <p>
                                La structure générale du site, ainsi que les textes, graphismes, images, sons et vidéos la composant, sont la propriété de l’éditeur ou de ses partenaires. Toute représentation et/ou reproduction et/ou exploitation partielle ou totale des contenus et services proposés par le site, par quelque procédé que ce soit, sans l’autorisation préalable et par écrit de l’éditeur est strictement interdite.
                            </p>
                        </section>

                        <section>
                            <h2 className="!mt-0">4. Cookies</h2>
                            <p>
                                Le site peut avoir recours à des techniques de « cookies » lui permettant de traiter des statistiques et des informations sur le trafic, de faciliter la navigation et d’améliorer le service pour le confort de l’utilisateur. Vous pouvez vous opposer à l’enregistrement de ces cookies en configurant votre logiciel de navigation.
                            </p>
                        </section>

                        <section>
                            <h2 className="!mt-0">5. Loi Applicable</h2>
                            <p>
                                Les présentes mentions légales sont régies par la loi française et marocaine. En cas de différend et à défaut d’accord amiable, le litige sera porté devant les tribunaux compétents.
                            </p>
                        </section>
                    </div>
                </div>
            </section>

            </main>

            <Footer />
        </>
    );
}
