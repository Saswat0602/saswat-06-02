import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

/**
 * Builds consistent Next.js Metadata with canonical URL, OpenGraph, and Twitter card fields.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = new URL(normalizedPath, siteConfig.url).toString();
  const ogImages = image ? [{ url: image, alt: title }] : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
