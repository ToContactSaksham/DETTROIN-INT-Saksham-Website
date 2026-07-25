import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { CAMPUSES } from "@/lib/school-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Campuses & Contact | Pavna School Aligarh" },
      {
        name: "description",
        content:
          "Addresses and phone numbers for the Pavna School campuses in Aligarh, Sasni and Hathras. Send an enquiry or book a campus tour.",
      },
      { property: "og:title", content: "Campuses & Contact | Pavna School Aligarh" },
      {
        property: "og:description",
        content:
          "Find our Aligarh, Sasni and Hathras campuses, send an enquiry or book a visit.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <p className="eyebrow">Campuses & contact</p>
        <h1 className="mt-2 max-w-3xl">Come and see the school</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Three campuses across Aligarh and Hathras. Call the campus directly,
          send an enquiry, or book a guided tour on a working school day.
        </p>
      </section>

      <section
        aria-labelledby="campuses-heading"
        className="mx-auto max-w-7xl px-4 pb-20"
      >
        <h2 id="campuses-heading" className="sr-only">
          Our campuses
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {CAMPUSES.map((c) => (
            <li
              key={c.name}
              className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]"
            >
              <h3 className="text-base">{c.name}</h3>
              <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                {c.address}
              </p>
              <a
                href={c.href}
                aria-label={`Call ${c.name} on ${c.phone}`}
                className="press tap mt-4 inline-flex items-center gap-2 rounded-xl bg-secondary px-4 text-sm font-semibold text-secondary-foreground"
              >
                <Phone className="size-4" aria-hidden="true" />
                {c.phone}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="enquire"
        aria-labelledby="enquire-heading"
        className="mx-auto max-w-3xl scroll-mt-28 px-4 pb-16"
      >
        <div className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-soft)] md:p-10">
          <p className="eyebrow">Enquiry</p>
          <h2 id="enquire-heading" className="mt-2">
            Talk to our admissions team
          </h2>
          <form
            className="mt-8 grid gap-5 sm:grid-cols-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-2">
              <label htmlFor="c-name" className="text-sm font-medium">
                Your name
              </label>
              <input
                id="c-name"
                name="name"
                required
                className="tap rounded-xl border border-input bg-background px-4 text-sm placeholder:text-muted-foreground"
                placeholder="Full name"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="c-phone" className="text-sm font-medium">
                Mobile number
              </label>
              <input
                id="c-phone"
                name="phone"
                type="tel"
                required
                className="tap rounded-xl border border-input bg-background px-4 text-sm placeholder:text-muted-foreground"
                placeholder="+91"
              />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <label htmlFor="c-message" className="text-sm font-medium">
                Your enquiry
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={4}
                className="rounded-xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground"
                placeholder="Which campus and grade are you asking about?"
              />
            </div>
            <button
              type="submit"
              className="press tap inline-flex items-center justify-center rounded-xl bg-accent px-6 font-semibold text-accent-foreground sm:col-span-2"
            >
              Send enquiry
            </button>
          </form>
        </div>
      </section>

      <section
        id="tour"
        aria-labelledby="tour-heading"
        className="mx-auto max-w-3xl scroll-mt-28 px-4 pb-20"
      >
        <div className="rounded-3xl bg-primary p-8 text-primary-foreground md:p-10">
          <h2 id="tour-heading" className="text-primary-foreground">
            Book a campus tour
          </h2>
          <p className="mt-3 text-primary-foreground/80">
            Tours run Monday to Friday, 9:30 AM to 12:30 PM, when classes are in
            session. Call the campus you would like to visit and we will confirm
            a slot the same day.
          </p>
          <a
            href="tel:+918006409344"
            className="press tap mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-6 font-semibold text-accent-foreground"
            aria-label="Call Pavna School Aligarh to book a campus tour"
          >
            <Phone className="size-5" aria-hidden="true" />
            +91 8006409344
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
