// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { BLOG_POSTS, isIndexableBlogPost } from "@/lib/blog-posts";
import { GOV_SERVICES } from "@/lib/gov-services";
import { INDEXABLE_TOOL_SLUGS } from "@/lib/indexable-utility-tools";

const BASE_URL = "https://www.bharataisathi.com";

interface SitemapEntry {
  path: string;
  changefreq?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/tools", changefreq: "weekly", priority: "0.9" },
          { path: "/chat", changefreq: "weekly", priority: "0.9" },

          { path: "/voice", changefreq: "monthly", priority: "0.7" },
          { path: "/pdf", changefreq: "monthly", priority: "0.7" },
          { path: "/translator", changefreq: "monthly", priority: "0.7" },
          { path: "/coder", changefreq: "monthly", priority: "0.7" },
          { path: "/resume", changefreq: "monthly", priority: "0.7" },
          { path: "/invoice", changefreq: "monthly", priority: "0.8" },
          { path: "/meeting-notes", changefreq: "monthly", priority: "0.8" },
          { path: "/presentation", changefreq: "monthly", priority: "0.8" },
          { path: "/poster-maker", changefreq: "weekly", priority: "0.9" },

          { path: "/letter", changefreq: "monthly", priority: "0.8" },
          { path: "/data-analyzer", changefreq: "monthly", priority: "0.8" },
          { path: "/hr-assistant", changefreq: "monthly", priority: "0.8" },
          { path: "/agreement", changefreq: "monthly", priority: "0.8" },
          { path: "/content-creator", changefreq: "weekly", priority: "0.8" },
          { path: "/creator", changefreq: "weekly", priority: "0.9" },
          { path: "/creator/content-generator", changefreq: "weekly", priority: "0.8" },
          { path: "/creator/script-generator", changefreq: "weekly", priority: "0.8" },
          { path: "/creator/shorts-generator", changefreq: "weekly", priority: "0.8" },
          { path: "/creator/hook-generator", changefreq: "weekly", priority: "0.8" },
          { path: "/creator/storyboard-generator", changefreq: "weekly", priority: "0.8" },
          { path: "/creator/thumbnail-maker", changefreq: "weekly", priority: "0.8" },
          { path: "/creator/subtitles", changefreq: "weekly", priority: "0.8" },
          { path: "/creator/voice-over", changefreq: "weekly", priority: "0.8" },
          { path: "/creator/video-editor", changefreq: "weekly", priority: "0.8" },
          { path: "/creator/auto-video", changefreq: "weekly", priority: "0.8" },

          { path: "/work", changefreq: "weekly", priority: "0.9" },
          { path: "/work/marketplace", changefreq: "weekly", priority: "0.8" },

          { path: "/sathi-agent", changefreq: "weekly", priority: "0.95" },
          { path: "/services", changefreq: "weekly", priority: "0.9" },
          { path: "/pricing", changefreq: "monthly", priority: "0.8" },
          { path: "/blog", changefreq: "weekly", priority: "0.6" },
          { path: "/faq", changefreq: "monthly", priority: "0.6" },
          { path: "/about", changefreq: "monthly", priority: "0.7" },
          { path: "/contact", changefreq: "monthly", priority: "0.5" },
          { path: "/pmay", changefreq: "monthly", priority: "0.8" },
          { path: "/business", changefreq: "monthly", priority: "0.8" },
          { path: "/business/gst", changefreq: "monthly", priority: "0.7" },
          { path: "/business/udyam", changefreq: "monthly", priority: "0.7" },
          { path: "/business/svanidhi", changefreq: "monthly", priority: "0.7" },
          { path: "/business/fssai", changefreq: "monthly", priority: "0.7" },
          { path: "/gov", changefreq: "weekly", priority: "0.9" },
          { path: "/mera-haq-checker", changefreq: "weekly", priority: "0.9" },
          { path: "/photo-signature-size", changefreq: "weekly", priority: "0.8" },
          { path: "/deadline-reminder", changefreq: "weekly", priority: "0.8" },
          { path: "/document-pdf-maker", changefreq: "weekly", priority: "0.8" },
          { path: "/background-remover", changefreq: "weekly", priority: "0.8" },
          { path: "/thumbnail-maker", changefreq: "weekly", priority: "0.9" },
          { path: "/banner-maker", changefreq: "weekly", priority: "0.9" },
          { path: "/english-speaking-practice", changefreq: "weekly", priority: "0.8" },
          { path: "/voice-to-text-notes", changefreq: "weekly", priority: "0.8" },
          { path: "/gov/forms", changefreq: "weekly", priority: "0.8" },
          { path: "/gov/documents", changefreq: "monthly", priority: "0.7" },
          { path: "/gov/eligibility", changefreq: "monthly", priority: "0.7" },
          { path: "/career", changefreq: "weekly", priority: "0.8" },
          { path: "/email", changefreq: "monthly", priority: "0.7" },
          { path: "/blog-writer", changefreq: "monthly", priority: "0.7" },
          { path: "/social", changefreq: "monthly", priority: "0.7" },
          { path: "/grammar", changefreq: "monthly", priority: "0.7" },
          { path: "/summarizer", changefreq: "monthly", priority: "0.7" },
          { path: "/shorts-agent", changefreq: "weekly", priority: "0.8" },
          { path: "/privacy", changefreq: "yearly", priority: "0.3" },
          { path: "/terms", changefreq: "yearly", priority: "0.3" },
          { path: "/disclaimer", changefreq: "yearly", priority: "0.3" },
          { path: "/cookies", changefreq: "yearly", priority: "0.3" },
          { path: "/refund-policy", changefreq: "yearly", priority: "0.3" },
          { path: "/ai-policy", changefreq: "yearly", priority: "0.4" },
          { path: "/editorial-policy", changefreq: "yearly", priority: "0.4" },
          // Only substantial posts are submitted for indexing; short posts
          // are noindex (see blog.$slug) and stay out of the sitemap too.
          ...GOV_SERVICES.filter((s) => s.contentKind !== "directory").map((s) => ({
            path: `/gov/${s.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          // Phased indexing: only the first 10 high-demand utility tools.
          ...INDEXABLE_TOOL_SLUGS.map((slug) => ({
            path: `/tools/${slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...BLOG_POSTS.filter(isIndexableBlogPost).map((p) => ({
            path: `/blog/${p.slug}`,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
        ];

        const seen = new Set<string>();
        const urls = entries.filter((e) => (seen.has(e.path) ? false : (seen.add(e.path), true)))
          .map((e) =>
            [
              `  <url>`,
              `    <loc>${BASE_URL}${e.path}</loc>`,
              e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
              e.priority ? `    <priority>${e.priority}</priority>` : null,
              `  </url>`,
            ]
              .filter(Boolean)
              .join("\n"),
          )
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
