import JsonLd from "@/components/JsonLd";
import { collectionSchema } from "@/lib/schema";
import ContentListing from "@/components/ContentListing";
import { getContentItems } from "@/lib/markdown";
import { Metadata } from 'next';
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
    title: "Magazine & Art de Vivre à Marrakech | Palais Ronsard",
    description: "Découvrez nos articles sur l'art de vivre, la culture et les secrets de Marrakech à travers notre magazine exclusif.",
    alternates: {
        canonical: '/articles',
    },
});

export default function ArticlesPage() {
    const articles = getContentItems("articles");

    return (
        <>
            <JsonLd
              data={collectionSchema(
                { name: "Magazine Marrakech", path: "/articles" },
                articles.map((h) => ({ name: h.title, path: `/articles/${h.slug}` })),
              )}
            />
            <ContentListing
                title="Magazine"
                subtitle="Chroniques et récits sur l'art de vivre à Marrakech."
                items={articles}
                basePath="/articles"
            />
        </>
    );
}
