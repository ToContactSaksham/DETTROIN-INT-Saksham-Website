import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { StatsBar } from "@/components/stats-bar";
import priyaJain from "@/assets/leader-priya-jain.jpg";
import artiJha from "@/assets/leader-arti-jha.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Pavna School Aligarh | Formerly DPS Aligarh" },
      {
        name: "description",
        content:
          "The story of Pavna School, Aligarh — founded in 1998, formerly DPS Aligarh — its leadership, values and 28-year legacy across three campuses.",
      },
      { property: "og:title", content: "About Pavna School Aligarh" },
      {
        property: "og:description",
        content:
          "Founded 1998, formerly DPS Aligarh. Meet our leadership and read about our legacy.",
      },
    ],
  }),
  component: About,
});

const LEADERS = [
  {
    name: "Ms. Priya Jain",
    role: "Chairperson",
    photo: priyaJain,
    alt: "Portrait of Ms. Priya Jain, Chairperson of Pavna School, Aligarh",
    quote:
      "We measure our work by the kind of adults our students become — capable, but also considerate. Learning here is meant to be demanding without being joyless.",
  },
  {
    name: "Ms. Arti Jha",
    role: "Principal",
    photo: artiJha,
    alt: "Portrait of Ms. Arti Jha, Principal of Pavna School, Aligarh",
    quote:
      "Education in India is shifting from content to concept, and our classrooms are shifting with it. Complacency is the one thing we do not allow ourselves.",
  },
];

function About() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <p className="eyebrow">About Pavna</p>
        <h1 className="mt-2 max-w-3xl">
          Twenty-eight years of teaching in Aligarh
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Pavna School was founded in 1998 by Shri Pawan Jain of the Pavna
          Group. The school operated as DPS Aligarh for much of that time and
          now carries the Pavna name across all three campuses — the same
          faculty, grounds and standards, under one identity.
        </p>
      </section>

      <StatsBar />

      <section
        id="legacy"
        aria-labelledby="legacy-heading"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20"
      >
        <p className="eyebrow">Our legacy</p>
        <h2 id="legacy-heading" className="mt-2">
          What the rebrand does and does not change
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              t: "Unchanged",
              d: "Campus, faculty, CBSE affiliation, curriculum and fee structure continue exactly as before.",
            },
            {
              t: "Changed",
              d: "The school's name, crest and communications now sit under a single Pavna identity across Aligarh, Sasni and Hathras.",
            },
            {
              t: "For alumni",
              d: "Records issued under the former name remain valid. Alumni services and transfer certificates are unaffected.",
            },
          ].map((c) => (
            <article
              key={c.t}
              className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]"
            >
              <h3 className="text-base">{c.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="management"
        aria-labelledby="management-heading"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20"
      >
        <p className="eyebrow">School Board of Management</p>
        <h2 id="management-heading" className="mt-2">
          Management
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          The board sets academic direction and standards across all three
          Pavna campuses.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {LEADERS.map((l) => (
            <figure
              key={l.name}
              className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-center gap-4">
                <img
                  src={l.photo}
                  alt={l.alt}
                  width={768}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  className="size-20 shrink-0 rounded-full border-2 border-accent/60 object-cover"
                />
                <figcaption>
                  <span className="block font-display text-base font-bold">
                    {l.name}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {l.role}
                  </span>
                </figcaption>
              </div>
              <blockquote className="mt-6 text-lg text-foreground">
                “{l.quote}”
              </blockquote>
            </figure>
          ))}
        </div>
      </section>

    </SiteLayout>
  );
}
