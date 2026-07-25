import { Link } from "@tanstack/react-router";
import { CAMPUSES } from "@/lib/school-data";

const COLUMNS = [
  {
    title: "About Pavna",
    links: [
      { label: "Overview", to: "/about" as const, hash: undefined },
      { label: "Management", to: "/about" as const, hash: "management" },
      { label: "Our legacy", to: "/about" as const, hash: "legacy" },
    ],
  },
  {
    title: "Academics & Life",
    links: [
      { label: "Programmes", to: "/" as const, hash: "programmes" },
      { label: "Campus life", to: "/" as const, hash: "gallery" },
      { label: "FAQ", to: "/" as const, hash: "faq" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "Admission process", to: "/admissions" as const, hash: undefined },
      { label: "Fees & prospectus", to: "/admissions" as const, hash: "fees" },
      { label: "Apply online", to: "/admissions" as const, hash: "apply" },
    ],
  },
  {
    title: "Campuses & Contact",
    links: [
      { label: "Our campuses", to: "/contact" as const, hash: undefined },
      { label: "Enquire", to: "/contact" as const, hash: "enquire" },
      { label: "Book a tour", to: "/contact" as const, hash: "tour" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-primary pb-28 text-primary-foreground md:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_2fr]">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary-foreground">
              Pavna School
            </h2>
            <p className="mt-3 max-w-sm text-sm text-primary-foreground/75">
              A CBSE school in Aligarh, formerly DPS Aligarh, educating students
              for academic strength and everyday character since 1998.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-sm font-bold uppercase tracking-widest text-primary-foreground">
                  {col.title}
                </h3>
                <ul className="mt-3 space-y-1">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        hash={l.hash}
                        className="flex min-h-11 items-center text-sm text-primary-foreground/75 underline-offset-4 hover:text-primary-foreground hover:underline"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <ul className="mt-12 grid gap-6 border-t border-primary-foreground/15 pt-8 sm:grid-cols-3">
          {CAMPUSES.map((c) => (
            <li key={c.name}>
              <h3 className="font-display text-base font-semibold text-primary-foreground">
                {c.name}
              </h3>
              <p className="mt-1 text-sm text-primary-foreground/75">{c.address}</p>
              <a
                href={c.href}
                className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-gold underline-offset-4 hover:underline"
              >
                {c.phone}
              </a>
            </li>
          ))}
        </ul>

        {/* Single copyright row — no duplicated legal/credit nodes. */}
        <div className="mt-10 flex flex-col gap-2 border-t border-primary-foreground/15 pt-6 text-sm text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Pavna School. All rights reserved.</p>
          <p>Privacy Policy · Terms of Service · Sitemap</p>
        </div>
      </div>
    </footer>
  );
}
