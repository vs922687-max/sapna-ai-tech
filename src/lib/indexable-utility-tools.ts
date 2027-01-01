// Phased indexing for utility tools (2027-01-01): every tool now has a
// unique guide + unique FAQs, but only this first high-demand batch is
// indexable and in the sitemap. The rest stay noindex until Search Console
// shows this batch indexing cleanly, so a sudden block of similar-format
// pages does not read as programmatic thin content.
export const INDEXABLE_TOOL_SLUGS = [
  "emi-calculator",
  "gst-calculator",
  "age-calculator",
  "bmi-calculator",
  "sip-calculator",
  "word-counter",
  "image-compressor",
  "resize-image",
  "qr-code-generator",
  "password-generator",
] as const;

const INDEXABLE = new Set<string>(INDEXABLE_TOOL_SLUGS);

export function isIndexableTool(slug: string): boolean {
  return INDEXABLE.has(slug);
}
