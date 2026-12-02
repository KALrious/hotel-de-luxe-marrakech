import JsonLd from "@/components/JsonLd";
import { collectionSchema } from "@/lib/schema";
import ContentListing from "@/components/ContentListing";
import { getContentItems } from "@/lib/markdown";
import { Metadata } from 'next';
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
    title: "Interviews & Rencontres | Les Visages de Marrakech",
    description: "Rencontrez les personnalités qui font vibrer Marrakech. Interviews exclusives avec des chefs, artistes et hôteliers d'exception.",
    alternates: {
        canonical: '/interviews',
    },
});

export default function InterviewsPage() {
    const interviews = getContentItems("interviews");

    return (
        <>
            <JsonLd
              data={collectionSchema(
                { name: "Interviews Marrakech", path: "/interviews" },
                interviews.map((h) => ({ name: h.title, path: `/interviews/${h.slug}` })),
              )}
            />
            <ContentListing
                title="Interviews"
                subtitle="Rencontre avec les visages qui font battre le cœur de la ville."
                items={interviews}
                basePath="/interviews"
            />
        </>
    );
}
