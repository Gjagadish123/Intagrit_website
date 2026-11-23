import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { PostCard } from "@/components/post-card";
import { ProjectPlate } from "@/components/project-plate";
import { Reveal } from "@/components/reveal";
import { CtaBand, Footer } from "@/components/sections/cta-footer";
import { BLOG_POSTS } from "@/lib/blog";
import { og } from "@/lib/seo";

const DESCRIPTION =
  "Stories from the products IntaGrit Technology has built: field sales automation, gym operations, healthcare logistics, government monitoring, HR SaaS, and more.";

export const metadata: Metadata = {
  title: "Blog",
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: og("Blog — IntaGrit Technology", DESCRIPTION, "/blog"),
};

export default function BlogPage() {
  const [lead, ...rest] = BLOG_POSTS;

  return (
    <>
      <PageHero
        file="Blog — Project stories"
        eyebrow="From the build floor"
        title={
          <>
            The thinking behind
            <br className="hidden sm:inline" />
            <span className="sm:hidden"> </span>
            the software we ship.
          </>
        }
        lede="What each product had to solve, the decisions that shaped it, and how it was built."
      />

      <main>
        <section className="bg-white py-[clamp(48px,6vw,88px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
            <Reveal>
              <Link
                href={`/blog/${lead.slug}`}
                className="group/card grid items-center gap-x-[clamp(32px,4vw,72px)] gap-y-6 lg:grid-cols-[1.2fr_1fr]"
              >
                <ProjectPlate
                  project={lead.project}
                  priority
                  sizes="(min-width: 1024px) 54vw, 92vw"
                />
                <span className="block">
                  <span className="block font-mono text-[11px] tracking-[0.14em] text-gray-600 uppercase">
                    Featured story
                  </span>
                  <span className="group-hover/card:text-orange mt-4 block text-[clamp(1.7rem,3.2vw,2.8rem)] leading-[1.1] font-medium tracking-[-0.025em] text-balance transition-colors duration-300">
                    {lead.title}
                  </span>
                  <span className="mt-4 block max-w-[520px] text-[clamp(15px,1.15vw,17px)] leading-[1.65] text-gray-600">
                    {lead.excerpt}
                  </span>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                    Read the story
                    <ArrowRight
                      className="size-4 transition-transform duration-500 group-hover/card:translate-x-1"
                      strokeWidth={2}
                    />
                  </span>
                </span>
              </Link>
            </Reveal>

            <div className="mt-[clamp(48px,6vw,88px)] grid grid-cols-1 gap-x-[clamp(20px,2.4vw,36px)] gap-y-[clamp(40px,4.5vw,64px)] border-t border-gray-200 pt-[clamp(40px,4.5vw,64px)] md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <Reveal key={post.slug}>
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
