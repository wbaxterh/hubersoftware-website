import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const LAST_MODIFIED = new Date("2026-07-26");

const ROUTES: Array<{ path: string; priority: number; modified?: string }> = [
  { path: "/", priority: 1, modified: "2027-01-01" },
  { path: "/services", priority: 0.9, modified: "2026-12-29" },
  { path: "/work", priority: 0.9, modified: "2027-01-01" },
  { path: "/work/bluegrass-damage-appraisal", priority: 0.8, modified: "2026-12-29" },
  { path: "/work/helio", priority: 0.7, modified: "2026-12-29" },
  { path: "/work/trick-book", priority: 0.7, modified: "2027-01-01" },
  { path: "/work/ai-support-platform", priority: 0.8, modified: "2026-12-29" },
  { path: "/about", priority: 0.8, modified: "2026-12-29" },
  { path: "/tools", priority: 0.7, modified: "2027-01-01" },
  { path: "/tools/navi-notetaker", priority: 0.7, modified: "2026-12-29" },
  { path: "/tools/pdf-merger", priority: 0.5, modified: "2026-12-29" },
  { path: "/nda-sign", priority: 0.4, modified: "2026-12-29" },
  { path: "/contact", priority: 0.9, modified: "2026-12-29" },
  { path: "/privacy", priority: 0.2, modified: "2027-01-01" },
  { path: "/terms", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: `${SITE.url}${r.path === "/" ? "" : r.path}`,
    lastModified: r.modified ? new Date(r.modified) : LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
