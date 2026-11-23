import { CtaLink } from "@/components/cta-link";
import { HorizontalProjects } from "@/components/motion/horizontal-projects";
import { Reveal } from "@/components/reveal";
import { SectionIntro } from "@/components/section-intro";
import { FEATURED_PROJECTS } from "@/lib/projects";

export function Work() {
  return (
    <section id="work" data-screen-label="Featured work" className="bg-[#F5F5F5] py-[clamp(64px,7.5vw,112px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <SectionIntro
          index="05"
          label="Selected Work"
          badge="Featured client work"
          title={
            <>
              Real products,
              <br className="hidden sm:inline" />
              <span className="sm:hidden"> </span>
              running real businesses.
            </>
          }
          lede="Field sales teams, gyms, hospitals, district governments, and D2C brands run their daily operations on software we engineered."
        />
      </div>

      {/* Right padding only below md — on desktop the track must run to the edge. */}
      <div className="mt-[clamp(40px,4.5vw,64px)] px-[clamp(20px,3.4vw,48px)] md:pr-0">
        <HorizontalProjects projects={FEATURED_PROJECTS} />
      </div>

      <div className="mx-auto max-w-[1440px] px-[clamp(20px,3.4vw,48px)]">
        <Reveal>
          <div className="mt-[clamp(48px,5vw,64px)] flex">
            <CtaLink href="/services/software-development#projects" variant="dark">
              All projects
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
