import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { StatsBar } from "@/components/stats-bar";
import { ProgramsSection } from "@/components/programs-section";
import { FaqSection } from "@/components/faq-section";
import { GALLERY } from "@/lib/school-data";
import heroImage from "@/assets/campus-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pavna School Aligarh | CBSE Day & Boarding School" },
      {
        name: "description",
        content:
          "Pavna School (formerly DPS Aligarh) is a CBSE day and boarding school with AI & robotics, sports, SEEL and a 1:12 student-teacher ratio. Admissions open.",
      },
      { property: "og:title", content: "Pavna School Aligarh | CBSE Day & Boarding School" },
      {
        property: "og:description",
        content:
          "A CBSE school in Aligarh since 1998. Explore programmes, campus life and the admissions process.",
      },
    ],
    links: [
      { rel: "preload", as: "image", href: heroImage },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt="Students in navy uniforms walking through the Pavna School campus at golden hour"
          width={1920}
          height={1088}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/35"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 py-24 md:py-36">
          <p className="eyebrow text-gold">Admissions open · 2026–27</p>
          <h1 className="mt-3 max-w-3xl text-primary-foreground">
            Nurturing future leaders through holistic education
          </h1>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
            A CBSE day and boarding school in Aligarh, teaching since 1998 —
            with a 1:12 student–teacher ratio and a curriculum that reaches well
            past the textbook.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/admissions"
              hash="apply"
              className="press tap inline-flex items-center gap-2 rounded-xl bg-accent px-6 text-base font-semibold text-accent-foreground"
            >
              Apply online
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              hash="enquire"
              className="press tap inline-flex items-center gap-2 rounded-xl border border-primary-foreground/40 bg-primary/40 px-6 text-base font-semibold text-primary-foreground backdrop-blur"
            >
              Enquire now
            </Link>
          </div>
        </div>
      </section>

      {/* Stats — single instance, animated once on scroll */}
      <StatsBar />

      {/* Welcome */}
      <section
        aria-labelledby="welcome-heading"
        className="mx-auto max-w-7xl px-4 py-20"
      >
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div>
            <p className="eyebrow">Welcome</p>
            <h2 id="welcome-heading" className="mt-2">
              Pavna School, Aligarh
            </h2>
            <p className="mt-6 text-muted-foreground">
              Founded in 1998 by Shri Pawan Jain, the school began with a simple
              intention: give students in Aligarh an education that keeps pace
              with the world they will graduate into. Nearly three decades on,
              that work continues across three campuses.
            </p>
            <p className="mt-4 text-muted-foreground">
              We teach for academic strength and everyday character in equal
              measure — small class groups, mentors who know each child, and
              room to try things and get them wrong first.
            </p>
            <Link
              to="/about"
              className="press tap mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground"
            >
              Read our story
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              { t: "CBSE curriculum", d: "Pre-primary through Class XII" },
              { t: "1:12 ratio", d: "1:8 in the early years programme" },
              { t: "Flexible boarding", d: "Day, weekly and full boarding" },
              { t: "Three campuses", d: "Aligarh, Sasni and Hathras" },
            ].map((f) => (
              <div
                key={f.t}
                className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
              >
                <dt className="font-display text-base font-bold">{f.t}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{f.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Programmes — tabs on desktop, accordion on mobile */}
      <ProgramsSection />

      {/* Gallery */}
      <section
        id="gallery"
        aria-labelledby="gallery-heading"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20"
      >
        <p className="eyebrow">Life at Pavna</p>
        <h2 id="gallery-heading" className="mt-2">
          Photo gallery
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY.map((g) => (
            <li key={g.title}>
              <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={g.src}
                    alt={g.alt}
                    width={1024}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="p-5">
                  <h3 className="text-base">{g.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{g.caption}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <FaqSection />

      {/* Closing CTA */}
      <section
        aria-labelledby="cta-heading"
        className="mx-auto max-w-7xl px-4 pb-8"
      >
        <div className="rounded-3xl bg-primary px-6 py-14 text-center md:px-16">
          <h2 id="cta-heading" className="text-primary-foreground">
            Begin your journey at Pavna
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Applications for the 2026–27 session are open across all three
            campuses.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/admissions"
              hash="apply"
              className="press tap inline-flex items-center gap-2 rounded-xl bg-accent px-6 font-semibold text-accent-foreground"
            >
              Apply now
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <Link
              to="/admissions"
              hash="fees"
              className="press tap inline-flex items-center gap-2 rounded-xl border border-primary-foreground/40 px-6 font-semibold text-primary-foreground"
            >
              <Download className="size-5" aria-hidden="true" />
              Download prospectus
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
