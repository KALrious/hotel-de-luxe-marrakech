import ContentDetail from "@/components/ContentDetail";
import { getContentItems, getContentItemBySlug } from "@/lib/markdown";
import { Metadata } from 'next';
import { withSocial } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const item = getContentItemBySlug("articles", slug);

    if (!item) return {};

    return withSocial({
        title: `${item.title} | Magazine Marrakech`,
        description: item.description,
        alternates: {
            canonical: `/articles/${slug}`,
        },
    }, { image: item.image, type: "article", publishedTime: item.date });
}

export async function generateStaticParams() {
    const items = getContentItems("articles");
    return items.map((item) => ({ slug: item.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return <ContentDetail slug={slug} type="articles" />;
}
