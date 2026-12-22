import type { Metadata } from "next";
import { AUTHOR_NAME } from "@/lib/identity";
import { type Thread, threadPath } from "@/content/threads";

export const SITE_URL = "https://www.sandithdev.com";
export const PERSON_ID = `${SITE_URL}/#sandith`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const isPreview = process.env.VERCEL_ENV === "preview";

// A new URL lets share crawlers refresh artwork independently of the page URL.
export const sharingImageUrl = (slug: string) => `${SITE_URL}/og/${slug}?v=galaxy-3`;

export const seoPages = {
  home: {
    path: "/", title: AUTHOR_NAME,
    description: `Step inside the galaxy of ${AUTHOR_NAME}. Wander between worlds and read personal reflections on memory, curiosity and everyday life.`,
    headline: "Quiet outside.\nWorlds within.", index: true,
  },
  about: {
    path: "/about", title: `About ${AUTHOR_NAME}`,
    description: `Meet ${AUTHOR_NAME} from Sri Lanka and discover the small details that stay with him long after he first notices them.`,
    headline: "Ideas I want\nto make real.", index: true,
  },
  contact: {
    path: "/contact", title: `Contact ${AUTHOR_NAME}`,
    description: `Leave ${AUTHOR_NAME} a note, share a story or say hello.`,
    headline: "Something\nin mind?", index: true,
  },
  why: {
    path: "/why", title: `Why I Create | ${AUTHOR_NAME}`,
    description: `Why ${AUTHOR_NAME} imagines the mind as a galaxy and gives quiet thoughts a place to go between art and code.`,
    headline: "Where the\nquiet goes.", index: true,
  },
  threads: {
    path: "/blogs", title: `Threads | ${AUTHOR_NAME}`,
    description: `Personal essays by ${AUTHOR_NAME} on technology, creativity and the things we notice in passing.`,
    headline: "Thoughts\ntaking shape.", index: true,
  },
} as const;

export type SeoPage = keyof typeof seoPages;

export function pageMetadata(key: SeoPage): Metadata {
  const page = seoPages[key];
  const index = page.index && !isPreview;
  const image = { url: sharingImageUrl(key), width: 1200, height: 630, alt: `${page.title}. ${page.headline.replace("\n", " ")}` };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `${SITE_URL}${page.path}` },
    robots: { index, follow: true, ...(index ? { googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } } : {}) },
    openGraph: { type: "website", locale: "en_US", siteName: AUTHOR_NAME, url: `${SITE_URL}${page.path}`, title: page.title, description: page.description, images: [image] },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image] },
  };
}

export function threadMetadata(thread: Thread): Metadata {
  const title = `${thread.title} | ${AUTHOR_NAME}`;
  const url = `${SITE_URL}${threadPath(thread)}`;
  const image = { url: sharingImageUrl(thread.slug), width: 1200, height: 630, alt: thread.title };
  return {
    title, description: thread.description,
    authors: [{ name: AUTHOR_NAME, url: `${SITE_URL}/about` }],
    alternates: { canonical: url },
    robots: { index: !isPreview, follow: true, "max-image-preview": "large" },
    openGraph: { type: "article", title, description: thread.description, url, siteName: AUTHOR_NAME, locale: "en_US", publishedTime: thread.published, authors: [`${SITE_URL}/about`], images: [image] },
    twitter: { card: "summary_large_image", title, description: thread.description, images: [image] },
  };
}
