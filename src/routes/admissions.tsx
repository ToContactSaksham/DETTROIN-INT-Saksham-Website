import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions 2026–27 | Pavna School Aligarh" },
      {
        name: "description",
        content:
          "Admission process, fee structure, prospectus and the online application form for Pavna School, Aligarh. CBSE day and boarding admissions open for 2026–27.",
      },
      { property: "og:title", content: "Admissions 2026–27 | Pavna School Aligarh" },
      {
        property: "og:description",
        content:
          "Four-step admission process, fees, prospectus and online application for Pavna School, Aligarh.",
      },
    ],
  }),
  component: Admissions,
});

const STEPS = [
  { t: "Register your interest", d: "Submit the enquiry form with your child's current grade and preferred campus." },
  { t: "Interaction", d: "An informal interaction with our academic team, and a short assessment for Class IV and above." },
  { t: "Documents", d: "Share the report card, transfer certificate, birth certificate and address proof." },
  { t: "Confirm the seat", d: "Pay the admission fee to confirm; the class teacher gets in touch before day one." },
];

function Admissions() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <p className="eyebrow">Admissions 2026–27</p>
        <h1 className="mt-2 max-w-3xl">Joining Pavna, step by step</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Admissions are open for pre-primary through Class XII across our
          Aligarh, Sasni and Hathras campuses, for day and boarding students.
        </p>
      </section>

      <section
        aria-labelledby="process-heading"
        className="mx-auto max-w-7xl px-4 pb-20"
      >
        <h2 id="process-heading" className="sr-only">
          Admission process
        </h2>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li
              key={s.t}
              className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]"
            >
              <span className="grid size-10 place-items-center rounded-full bg-accent font-display font-bold text-accent-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 text-base">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="fees"
        aria-labelledby="fees-heading"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-20"
      >
        <p className="eyebrow">Fees & downloads</p>
        <h2 id="fees-heading" className="mt-2">
          Fee structure and prospectus
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Fees vary by grade and by day, weekly or full boarding. The prospectus
          carries the complete grade-wise schedule along with transport and
          uniform costs.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#apply"
            className="press tap inline-flex items-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground"
            aria-label="Download the Pavna School fee structure"
          >
            <FileText className="size-5" aria-hidden="true" />
            Fee structure
          </a>
          <a
            href="#apply"
            className="press tap inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 font-semibold text-foreground"
            aria-label="Download the Pavna School prospectus"
          >
            <Download className="size-5" aria-hidden="true" />
            Download prospectus
          </a>
        </div>
      </section>

      <section
        id="apply"
        aria-labelledby="apply-heading"
        className="mx-auto max-w-3xl scroll-mt-28 px-4 pb-20"
      >
        <div className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-soft)] md:p-10">
          <p className="eyebrow">Apply online</p>
          <h2 id="apply-heading" className="mt-2">
            Start your application
          </h2>
          <form
            className="mt-8 grid gap-5 sm:grid-cols-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-2">
              <label htmlFor="student" className="text-sm font-medium">
                Student's full name
              </label>
              <input
                id="student"
                name="student"
                required
                className="tap rounded-xl border border-input bg-background px-4 text-sm placeholder:text-muted-foreground"
                placeholder="Full name"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="grade" className="text-sm font-medium">
                Grade applying for
              </label>
              <input
                id="grade"
                name="grade"
                required
                className="tap rounded-xl border border-input bg-background px-4 text-sm placeholder:text-muted-foreground"
                placeholder="e.g. Class VI"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="parent" className="text-sm font-medium">
                Parent / guardian name
              </label>
              <input
                id="parent"
                name="parent"
                required
                className="tap rounded-xl border border-input bg-background px-4 text-sm placeholder:text-muted-foreground"
                placeholder="Full name"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="phone" className="text-sm font-medium">
                Mobile number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className="tap rounded-xl border border-input bg-background px-4 text-sm placeholder:text-muted-foreground"
                placeholder="+91"
              />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <label htmlFor="notes" className="text-sm font-medium">
                Anything we should know?
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={4}
                className="rounded-xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground"
                placeholder="Preferred campus, boarding option, questions"
              />
            </div>
            <button
              type="submit"
              className="press tap inline-flex items-center justify-center rounded-xl bg-accent px-6 font-semibold text-accent-foreground sm:col-span-2"
            >
              Submit application
            </button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
