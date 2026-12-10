import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { DocBlocks } from "@/components/doc-blocks";
import { Reveal } from "@/components/reveal";
import { CtaBand, Footer } from "@/components/sections/cta-footer";
import { SiteHeader } from "@/components/site-header";
import { getPost } from "@/lib/blog";
import { docImagePath, formatPostDate, type DocPost } from "@/lib/docs-blog";
import { SITE_URL } from "@/lib/site";

function MonoLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">{children}</p>
  );
}

/** An article written in Google Docs, laid out like the project stories. */
export function DocArticle({
  post,
  next,
}: {
  post: DocPost;
  next: { href: string; label: string };
}) {
  const showCover = post.cover && !post.coverInBody;
  const projectStory = post.project && getPost(post.project.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    ...(post.cover ? { image: `${SITE_URL}${docImagePath(post, post.cover)}` } : {}),
    ...(post.date ? { datePublished: post.date } : {}),
    ...(post.updated ? { dateModified: post.updated } : {}),
    ...(post.topic ? { articleSection: post.topic } : {}),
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
            <span>{post.topic || "Article"}</span>
          </div>
          {post.example && (
            <p className="mb-[clamp(20px,2.4vw,32px)] max-w-[720px] border-l-2 border-orange pl-4 text-[14px] leading-relaxed text-gray-700">
              <span className="text-ink font-semibold">Example article.</span> This page shows how
              an article written in Google Docs appears on the website. It is not listed on the
              live Blog and is hidden from search engines.
            </p>
          )}
          <Reveal>
            <h1 className="max-w-[1040px] text-[clamp(2rem,5.2vw,4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
              {post.title}
            </h1>
          </Reveal>
          {post.summary && !post.summaryInBody && (
            <Reveal delay={0.05}>
              <p className="mt-5 max-w-[720px] text-[clamp(17px,1.5vw,21px)] leading-[1.5] text-gray-700">
                {post.summary}
              </p>
            </Reveal>
          )}
        </div>
      </header>

      <main>
        <article className="bg-white">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            {showCover && post.cover && (
              <Reveal>
                <div className="border-ink/10 relative -mt-px overflow-hidden rounded-2xl border bg-[#F5F5F5]">
                  <Image
                    src={docImagePath(post, post.cover)}
                    alt={post.cover.alt}
                    width={post.cover.w || 1600}
                    height={post.cover.h || 900}
                    priority
                    sizes="(min-width: 1440px) 1344px, 92vw"
                    className="h-auto max-h-[72vh] w-full object-cover"
                  />
                </div>
              </Reveal>
            )}

            <div className="grid grid-cols-1 gap-x-[clamp(40px,5vw,96px)] gap-y-10 py-[clamp(48px,5.5vw,80px)] lg:grid-cols-[220px_1fr]">
              <aside className="flex flex-col gap-7">
                {post.date && (
                  <div>
                    <MonoLabel>Published</MonoLabel>
                    <p className="mt-3 text-[15px] font-medium">{formatPostDate(post.date)}</p>
                  </div>
                )}
                {post.topic && (
                  <div>
                    <MonoLabel>Topic</MonoLabel>
                    <p className="mt-3 text-[15px] font-medium">{post.topic}</p>
                  </div>
                )}
                {post.project && (
                  <div>
                    <MonoLabel>The project</MonoLabel>
                    <p className="mt-3 text-[17px] font-semibold tracking-[-0.01em]">
                      {post.project.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                      {post.project.tagline}
                    </p>
                    {projectStory && (
                      <Link
                        href={`/blog/${projectStory.slug}`}
                        className="hover:text-orange mt-4 inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-300"
                      >
                        Read the project story
                        <ArrowRight className="size-4" strokeWidth={2} />
                      </Link>
                    )}
                  </div>
                )}
              </aside>

              <DocBlocks post={post} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-gray-200 py-[clamp(40px,4.5vw,64px)]">
              <div className="min-w-0">
                <MonoLabel>Next story</MonoLabel>
                <Link
                  href={next.href}
                  className="group mt-3 inline-flex items-center gap-4 text-[clamp(1.5rem,3.2vw,2.6rem)] font-medium tracking-[-0.025em] text-balance transition-colors hover:text-gray-600"
                >
                  {next.label}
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
                Talk to our team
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
