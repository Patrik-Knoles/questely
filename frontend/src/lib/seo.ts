import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://questely.com").replace(/\/$/, "");

/** Page metadata plus matching Open Graph / X tags and a canonical URL. The
 * share image is public/og.png (1200x630). */
const IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Questely: software, operations and brand for growing businesses" };

export function pageMeta(path: string, meta: { title: string; description: string }): Metadata {
  return {
    ...meta,
    alternates: { canonical: path },
    openGraph: { ...meta, url: path, type: "website", siteName: "Questely", locale: "en_US", images: [IMAGE] },
    twitter: { ...meta, card: "summary_large_image", images: [IMAGE] },
  };
}
