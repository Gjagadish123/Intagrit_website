import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { DocArticle } from "@/components/doc-article";
import { Reveal } from "@/components/reveal";
import { CtaBand, Footer } from "@/components/sections/cta-footer";
import { SiteHeader } from "@/components/site-header";
import { BLOG_POSTS, getPost } from "@/lib/blog";
import { docImagePath, getDocPost, getDocPosts } from "@/lib/docs-blog";
import { EXAMPLE_DOC_POST, EXAMPLE_SLUG } from "@/lib/docs-blog-example";
import { og } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

type Params = { slug: string };

// Project stories, plus the Google Docs articles known at build time. On a
// Node deployment a Doc published later is rendered on its first visit and
// refreshed with the feed (dynamicParams stays at its default, true).
export async function generateStaticParams(): Promise<Params[]> {
  const docPosts = await getDocPosts();
  return [...BLOG_POSTS, ...docPosts, EXAMPLE_DOC_POST].map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    const doc = slug === EXAMPLE_SLUG ? EXAMPLE_DOC_POST : await getDocPost(slug);
    if (!doc) return {};
    const url = `/blog/${doc.slug}`;
    const description = doc.summary.slice(0, 200);
    return {
      title: doc.title,
      description,
      alternates: { canonical: url },
      // The example article is a reference page: keep it out of search results.
      ...(doc.example ? { robots: { index: false, follow: true } } : {}),
      openGraph: og(
        doc.title,
        description,
        url,
        doc.cover ? docImagePath(doc, doc.cover) : doc.project?.image
      ),
    };
  }
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: og(post.title, post.excerpt, url, post.project.image),
  };
}

function MonoLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">{children}</p>
  );
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    const docPosts = await getDocPosts();
    if (slug === EXAMPLE_SLUG) {
      const first = docPosts[0];
      const next = first
        ? { href: `/blog/${first.slug}`, label: first.title }
        : { href: `/blog/${BLOG_POSTS[0].slug}`, label: BLOG_POSTS[0].project.name };
      return <DocArticle post={EXAMPLE_DOC_POST} next={next} />;
    }
    const index = docPosts.findIndex((p) => p.slug === slug);
    if (index === -1) notFound();
    const after = docPosts[index + 1];
    const next = after
      ? { href: `/blog/${after.slug}`, label: after.title }
      : { href: `/blog/${BLOG_POSTS[0].slug}`, label: BLOG_POSTS[0].project.name };
    return <DocArticle post={docPosts[index]} next={next} />;
  }

  const { project } = post;
  const index = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const next = BLOG_POSTS[(index + 1) % BLOG_POSTS.length];

  // No datePublished: these stories have no real publish date to report.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${project.image}`,
    articleSection: project.domain,
    author: { "@type": "Organization", name: "IntaGrit Technology", url: SITE_URL },
    publisher: { "@type": "Organization", name: "IntaGrit Technology", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="bg-[#EFEFEF]">
        <SiteHeader />
        <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,3.4vw,48px)] pt-[clamp(40px,5vw,72px)] pb-[clamp(40px,5vw,64px)]">
          <div className="mb-[clamp(32px,4.5vw,56px)] flex justify-between gap-4 border-t border-[#D9D9D6] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
            <Link
              href="/blog"
              className="hover:text-ink inline-flex items-center gap-1.5 transition-colors duration-300"
            >
              <ArrowLeft className="size-3.5" strokeWidth={2} />
              All stories
            </Link>
            <span>{project.domain}</span>
          </div>
          <Reveal>
            <h1 className="max-w-[1040px] text-[clamp(2rem,5.2vw,4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
              {post.title}
            </h1>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-5 max-w-[720px] text-[clamp(17px,1.5vw,21px)] leading-[1.5] text-gray-700">
              {post.excerpt}
            </p>
          </Reveal>
        </div>
      </header>

      <main>
        <article className="bg-white">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <Reveal>
              {/* group/card so the duotone lifts to full colour on hover. */}
              <div className="group/card -mt-px">
                <div
                  className="border-ink/10 relative isolate aspect-[3/2] overflow-hidden rounded-2xl border md:aspect-[16/8]"
                  style={{ background: project.tint }}
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    priority
                    sizes="(min-width: 1440px) 1344px, 92vw"
                    className="object-cover grayscale-[0.85] contrast-[1.06] transition-[filter] duration-[900ms] ease-[cubic-bezier(.25,.1,.25,1)] group-hover/card:grayscale-0"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-90 transition-opacity duration-[900ms] ease-[cubic-bezier(.25,.1,.25,1)] group-hover/card:opacity-0"
                    style={{ background: project.tint, mixBlendMode: "color" }}
                  />
                </div>
              </div>
            </Reveal>

            <dl className="grid grid-cols-2 gap-y-10 border-b border-gray-200 py-[clamp(40px,4.5vw,64px)] lg:grid-cols-4 lg:gap-y-0">
              {project.facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={
                    i % 2 === 1
                      ? "border-l border-gray-200 pl-[clamp(20px,3vw,36px)] lg:pl-[clamp(20px,2.4vw,36px)]"
                      : i === 0
                        ? ""
                        : "lg:border-l lg:border-gray-200 lg:pl-[clamp(20px,2.4vw,36px)]"
                  }
                >
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-3 text-[clamp(1.2rem,2vw,1.7rem)] leading-tight font-medium tracking-[-0.02em]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="grid grid-cols-1 gap-x-[clamp(40px,5vw,96px)] gap-y-10 py-[clamp(48px,5.5vw,80px)] lg:grid-cols-[220px_1fr]">
              <aside>
                <MonoLabel>The project</MonoLabel>
                <p className="mt-4 text-[17px] font-semibold tracking-[-0.01em]">{project.name}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{project.tagline}</p>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange mt-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-300"
                  >
                    Visit {new URL(project.url).hostname}
                    <ArrowUpRight className="size-4" strokeWidth={2} />
                  </a>
                )}
              </aside>

              <div className="flex max-w-[760px] flex-col gap-[clamp(36px,4vw,56px)]">
                {post.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.2] font-medium tracking-[-0.02em] text-balance">
                      {section.heading}
                    </h2>
                    <div className="mt-4 flex flex-col gap-4">
                      {section.paragraphs.map((para) => (
                        <p
                          key={para}
                          className="text-[clamp(16px,1.25vw,18px)] leading-[1.75] text-gray-800"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-[clamp(40px,5vw,96px)] gap-y-6 border-t border-gray-200 py-[clamp(48px,5.5vw,80px)] lg:grid-cols-[220px_1fr]">
              <MonoLabel>What we built</MonoLabel>
              <div className="grid grid-cols-1 gap-x-[clamp(24px,3vw,48px)] gap-y-8 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div key={feature.title} className="border-t border-gray-200 pt-5">
                    <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{feature.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-gray-200 py-[clamp(40px,4.5vw,64px)]">
              <div className="min-w-0">
                <MonoLabel>Next story</MonoLabel>
                <Link
                  href={`/blog/${next.slug}`}
                  className="group mt-3 inline-flex items-center gap-4 text-[clamp(1.7rem,3.6vw,2.9rem)] font-medium tracking-[-0.025em] transition-colors hover:text-gray-600"
                >
                  {next.project.name}
                  <span className="border-ink group-hover:bg-ink grid size-[clamp(40px,3.4vw,52px)] flex-none place-items-center rounded-full border transition-colors duration-500 group-hover:text-white">
                    <ArrowRight
                      size={18}
                      strokeWidth={2}
                      className="-rotate-45 transition-transform duration-500 group-hover:rotate-0"
                    />
                  </span>
                </Link>
              </div>
              <CtaLink href="/contact" variant="orange">
                Build something like this
              </CtaLink>
            </div>
          </div>
        </article>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
