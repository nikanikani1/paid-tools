import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { BRAND } from "@/lib/brands";
import { STYLE_PAGES } from "@/lib/style-pages";
import { GUIDES } from "@/lib/guides";
import { LANDSCAPE_GUIDES } from "@/lib/landscape-guides";

const BASE_ENTRIES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/refund", priority: 0.3, changeFrequency: "yearly" },
];

/** Only this build's brand has style pages; the other brand's slugs are not generated. */
const STYLE_ENTRIES = STYLE_PAGES.map((page) => ({
  path: `/styles/${page.id}`,
  priority: 0.7,
  changeFrequency: "monthly" as const,
}));

const GUIDE_ENTRIES = BRAND.kind === "haircolor" ? GUIDES.map((g) => ({ path: "/guides/" + g.slug, priority: 0.75, changeFrequency: "monthly" as const })) : [];

/** The landscape build has its own bottom-funnel guide route; the hair build 404s it. */
const LANDSCAPE_GUIDE_ENTRIES =
  BRAND.kind === "landscape"
    ? LANDSCAPE_GUIDES.map((g) => ({ path: "/landscape-guides/" + g.slug, priority: 0.7, changeFrequency: "monthly" as const }))
    : [];

const ENTRIES = [...BASE_ENTRIES, ...STYLE_ENTRIES, ...GUIDE_ENTRIES, ...LANDSCAPE_GUIDE_ENTRIES];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-22T00:00:00.000Z");
  return ENTRIES.map((entry) => ({
    url: `${SITE_URL}${entry.path === "/" ? "" : entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
