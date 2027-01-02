import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowLeft, ArrowRight, Calendar, Clock, Home, PenLine, User } from "lucide-react";
import { BLOG_POSTS, BLOG_REDIRECTS, getPostBySlug, isIndexableBlogPost, type BlogPost } from "@/lib/blog-posts";
import { AdSlot } from "@/components/ad-slot";
import { AdsterraNativeAd } from "@/components/adsterra-ads";
import { ShareButtons } from "@/components/share-buttons";
import { coverImageForPost, ogImageForPost } from "@/lib/og-image";

const BASE = "https://www.bharataisathi.com";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const target = BLOG_REDIRECTS[params.slug];
    if (target) throw redirect({ to: "/blog/$slug", params: { slug: target }, statusCode: 301 });
    const post = getPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Article not found — Bharat AI Sathi" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const post = loaderData.post;
    const url = `${BASE}/blog/${params.slug}`;
    const ogImage = ogImageForPost(post);
    const isHindi = /[\u0900-\u097F]/.test(post.title + post.body.slice(0, 500));
    return {
      meta: [
        { title: `${post.title} — Bharat AI Sathi` },
        // Short posts remain accessible to readers but stay out of search
        // indexes (thin-content risk); follow keeps their links crawlable.
        ...(isIndexableBlogPost(post) ? [] : [{ name: "robots", content: "noindex, follow" }]),
        { name: "description", content: post.description },
        { name: "author", content: post.author },
        { property: "article:published_time", content: post.date },
        { property: "article:section", content: post.category },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: "Bharat AI Sathi" },
        { property: "og:locale", content: isHindi ? "hi_IN" : "en_IN" },
        { property: "og:image", content: ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: post.title },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.title },
        { name: "twitter:description", content: post.description },
        { name: "twitter:image", content: ogImage },
        { name: "twitter:image:alt", content: post.title },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            articleSection: post.category,
            image: [ogImage],
            inLanguage: isHindi ? "hi-IN" : "en-IN",
            author: { "@type": "Person", name: post.author },
            publisher: {
              "@type": "Organization",
              name: "Bharat AI Sathi",
              url: BASE,
              logo: { "@type": "ImageObject", url: `${BASE}/app-icon-512.png` },
            },
            mainEntityOfPage: url,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: BASE },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: BlogPostPage,
  notFoundComponent: BlogPostNotFound,
});

function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|(?<=[\s(])\/(?:thumbnail-maker|banner-maker|poster-maker|background-remover|photo-signature-size|document-pdf-maker|mera-haq-checker|deadline-reminder|english-speaking-practice|voice-to-text-notes|sathi-agent|chat|gov|tools|blog|services|pricing|about|contact)(?:\/[a-z0-9][a-z0-9-]*)?)/g).map((part, k) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={k}>{part.slice(2, -2)}</strong>;
    if (/^\/[a-z0-9]/.test(part)) return <a key={k} href={part} className="font-medium text-primary underline underline-offset-2">{part}</a>;
    return part;
  });
}

function renderBody(body: string) {
  const blocks = body.split(/\n\n+/);
  let paragraphs = 0;
  return blocks.map((block, i) => {
    const isParagraph = !/^(#{2,3}\s|-\s|\d+\.\s)/.test(block);
    if (isParagraph) paragraphs += 1;
    const node = renderBlock(block, i);
    if (isParagraph && paragraphs === 2) {
      return (
        <div key={i}>
          {node}
          <AdsterraNativeAd className="my-8" />
          <AdSlot name="articleInline" className="my-8" />
        </div>
      );
    }
    return node;
  });
}

function renderBlock(block: string, i: number) {
    if (block.startsWith("## ")) {
      return (
        <h2 key={i} className="mt-8 font-display text-xl font-semibold text-foreground">
          {inline(block.replace(/^##\s+/, ""))}
        </h2>
      );
    }
    if (block.startsWith("### ")) {
      return (
        <h3 key={i} className="mt-6 font-display text-base font-semibold text-foreground">
          {inline(block.replace(/^###\s+/, ""))}
        </h3>
      );
    }
    if (/^-\s/.test(block)) {
      const items = block.split(/\n/).map((l) => l.replace(/^-\s*/, ""));
      return (
        <ul key={i} className="mt-4 list-disc space-y-1 pl-6">
          {items.map((it, j) => (
            <li key={j}>{inline(it)}</li>
          ))}
        </ul>
      );
    }
    if (/^\d+\.\s/.test(block)) {
      const items = block.split(/\n/).map((l) => l.replace(/^\d+\.\s*/, ""));
      return (
        <ol key={i} className="mt-4 list-decimal space-y-1 pl-6">
          {items.map((it, j) => (
            <li key={j}>{inline(it)}</li>
          ))}
        </ol>
      );
    }
    return (
      <p key={i} className="mt-4 leading-relaxed">
        {inline(block)}
      </p>
    );
}

function relatedFor(post: BlogPost) {
  const others = BLOG_POSTS.filter(isIndexableBlogPost).filter((p) => p.slug !== post.slug);
  const sameCategory = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category).sort((a, b) => (a.date < b.date ? 1 : -1));
  return [...sameCategory, ...rest].slice(0, 4);
}

function latestPosts(post: BlogPost) {
  return [...BLOG_POSTS].filter(isIndexableBlogPost)
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 5);
}

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const related = relatedFor(post);
  const latest = latestPosts(post);
  const cover = coverImageForPost(post);
  const published = new Date(post.date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main className="min-w-0">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-foreground">
              <Home className="h-3 w-3" /> Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-foreground">
              Blog
            </Link>
            <span>/</span>
            <span className="truncate text-foreground">{post.title}</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-widest text-primary">{post.category}</p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-muted-foreground">{post.description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><User className="h-3 w-3" /> {post.author}</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <time dateTime={post.date}>Published {published}</time>
            </span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readMinutes} min read</span>
          </div>

          {post.updated && <p className="mt-3 text-xs text-muted-foreground">Content revised <time dateTime={post.updated}>{new Date(post.updated).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</time>. Worked examples are illustrative, not measured results or real applications.</p>}

          <ShareButtons
            url={`${BASE}/blog/${post.slug}`}
            title={post.title}
            className="mt-6 border-t border-border/50 pt-5"
          />

          <img
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="(min-width: 1024px) 760px, 100vw"
            alt={`${post.title} — featured image, Bharat AI Sathi ${post.category} guide`}
            width={1200}
            height={640}
            decoding="async"
            className="mt-8 aspect-[15/8] w-full rounded-2xl border border-border/60 object-cover"
          />

          <article className="mt-8 text-sm text-muted-foreground [&_h2]:text-foreground [&_h3]:text-foreground [&_strong]:text-foreground">
            {renderBody(post.body)}
          </article>
          {post.sources && post.sources.length > 0 && <section aria-label="Sources and further reading" className="mt-8 rounded-xl border border-border/60 p-4 text-sm"><h2 className="font-semibold">Sources and further reading</h2><p className="mt-2 text-muted-foreground">Use the linked primary sources for the relevant facts and current instructions. Examples and suggested workflows are editorial guidance, not official decisions. A revision date does not mean every rule on an external website was verified.</p><ul className="mt-3 space-y-2">{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="break-words text-primary underline">{source.title}</a></li>)}</ul></section>}
          {post.slug.startsWith("aadhaar-update") && <section aria-label="Official sources" className="mt-8 rounded-xl border border-border/60 p-4 text-sm"><h2 className="mb-2 font-semibold">Official UIDAI sources</h2><p className="mb-3 text-muted-foreground">Fee and web-service corrections checked on 20 December 2026. Confirm current rules before applying.</p><div className="flex flex-wrap gap-4 text-primary"><a href="https://www.uidai.gov.in/images/Aadhaar_Enrolment__and__Update__-__English.pdf" target="_blank" rel="noopener noreferrer" className="underline">Aadhaar update fee sheet</a><a href="https://uidai.gov.in/en/my-aadhaar" target="_blank" rel="noopener noreferrer" className="underline">My Aadhaar services</a></div></section>}

          <section
            aria-label="About the author"
            className="mt-10 flex gap-4 rounded-2xl border border-border/60 bg-card/40 p-5"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
              <PenLine className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="text-sm">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Written by</p>
              <p className="mt-0.5 font-display text-base font-semibold text-foreground">{post.author}</p>
              <p className="mt-1 text-muted-foreground">
                The Bharat AI Sathi team writes practical, plain-language guides on AI tools,
                careers and Indian government services. Scheme rules, fees and dates change often —
                always confirm the latest details on the official website before you act.
                Published {published}.
              </p>
              <p className="mt-2 text-xs">
                <Link to="/about" className="text-primary hover:underline">About us</Link>
                {" · "}
                <Link to="/editorial-policy" className="text-primary hover:underline">Editorial Policy</Link>
                {" · "}
                <Link to="/ai-policy" className="text-primary hover:underline">AI Usage Policy</Link>
                {" · "}
                <a href="mailto:support@bharataisathi.com" className="text-primary hover:underline">
                  Report an error
                </a>
              </p>
            </div>
          </section>

          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-xl font-bold">Related posts</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    to="/blog/$slug"
                    params={{ slug: r.slug }}
                    className="rounded-xl border border-border/60 bg-card/40 p-4 transition-colors hover:border-primary/40"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-primary">{r.category}</p>
                    <p className="mt-1 text-sm font-semibold hover:text-primary">{r.title}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <AdSlot name="articleBottom" className="mt-12" />

          <div className="mt-10">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> Back to all articles
            </Link>
          </div>
        </main>

        <aside aria-label="Blog sidebar" className="space-y-6 lg:pt-16">
          <div className="lg:sticky lg:top-24 lg:space-y-6">
            <AdSlot name="blogSidebar" className="hidden lg:block" />
            <div className="rounded-2xl border border-border/60 bg-card/40 p-5">
              <h2 className="font-display text-base font-semibold">Latest articles</h2>
              <ul className="mt-3 space-y-3 text-sm">
                {latest.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: p.slug }}
                      className="line-clamp-2 text-muted-foreground hover:text-primary"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card/40 p-5 text-sm">
              <h2 className="font-display text-base font-semibold">Try free AI tools</h2>
              <p className="mt-1 text-muted-foreground">
                Chat, translate, build a resume or make a festival poster — in Hindi and English.
              </p>
              <Link to="/tools" className="mt-3 inline-flex items-center gap-1 text-primary hover:underline">
                Explore tools <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
      <SiteFooter />
    </div>
  );
}

function BlogPostNotFound() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold">Article not found</h1>
        <p className="mt-3 text-muted-foreground">
          This article may have been moved or renamed. Browse all our articles instead.
        </p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
