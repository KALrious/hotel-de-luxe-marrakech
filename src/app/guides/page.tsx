import JsonLd from "@/components/JsonLd";
import { collectionSchema } from "@/lib/schema";
import ContentListing from "@/components/ContentListing";
import { getContentItems } from "@/lib/markdown";
import { Metadata } from 'next';
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
    title: "Guides Pratiques Marrakech | Conseils & Incontournables",
    description: "Tout ce qu'il faut savoir pour préparer votre séjour à Marrakech : shopping de luxe, visites culturelles et bonnes adresses.",
    alternates: {
        canonical: '/guides',
    },
});

export default function GuidesPage() {
    const guides = getContentItems("guides");

    return (
        <>
            <JsonLd
              data={collectionSchema(
                { name: "Guides pratiques Marrakech", path: "/guides" },
                guides.map((h) => ({ name: h.title, path: `/guides/${h.slug}` })),
              )}
            />
            <ContentListing
                title="Guides"
                subtitle="Nos recommandations exclusives pour un séjour inoubliable."
                items={guides}
                basePath="/guides"
            />
        </>
    );
}
