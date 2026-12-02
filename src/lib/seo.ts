import type { Metadata } from "next";

export function getRelAttributes(url: string) {
    if (!url) return undefined;

    // Palais Ronsard exceptions (internal or official domain)
    const isPalaisRonsard =
        url.startsWith('/') ||
        url.toLowerCase().includes('ronsard') ||
        url.toLowerCase().includes('palais-ronsard');

    if (isPalaisRonsard) return undefined;

    // All other external links are nofollow
    return "nofollow noopener noreferrer";
}

export const SITE_URL = "https://www.hotel-de-luxe-marrakech.com";
export const SITE_NAME = "Hôtel de Luxe Marrakech";
export const DEFAULT_OG_IMAGE = "/images/hotels/palais-ronsard-hero.webp";

/** Absolute URL for a site path or an already-absolute URL. */
export function absoluteUrl(pathOrUrl: string) {
    return /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

/**
 * Completes page metadata with Open Graph and Twitter tags derived from the
 * page's own title, description and canonical. Without this, every page
 * inherits the root layout's tags (homepage title, URL and image).
 */
export function withSocial(
    meta: Metadata & { title: string; description: string; alternates: { canonical: string } },
    options: { image?: string; type?: "website" | "article"; publishedTime?: string } = {},
): Metadata {
    const image = options.image || DEFAULT_OG_IMAGE;
    const url = meta.alternates.canonical;
    return {
        ...meta,
        openGraph: {
            title: meta.title,
            description: meta.description,
            url,
            siteName: SITE_NAME,
            locale: "fr_FR",
            type: options.type ?? "website",
            images: [{ url: image, alt: meta.title }],
            ...(options.publishedTime ? { publishedTime: options.publishedTime } : {}),
        },
        twitter: {
            card: "summary_large_image",
            title: meta.title,
            description: meta.description,
            images: [image],
        },
    };
}
