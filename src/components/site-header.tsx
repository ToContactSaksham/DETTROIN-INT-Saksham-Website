import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

type MenuLink = { label: string; to: string; hash?: string; desc?: string };
type MenuGroup = { label: string; links: MenuLink[] };

/* Four categories, mega-menu grouped — replaces the old dense dropdown stack. */
const NAV: MenuGroup[] = [
  {
    label: "About Pavna",
    links: [
      { label: "Overview", to: "/about", desc: "Our story since 1998" },
      { label: "Management", to: "/about", hash: "management", desc: "School Board of Management" },
      { label: "Our legacy", to: "/about", hash: "legacy", desc: "28 years, three campuses" },
    ],
  },
  {
    label: "Academics & Life",
    links: [
      { label: "Programmes", to: "/", hash: "programmes", desc: "CBSE, AI & robotics, SEEL" },
      { label: "Campus life", to: "/", hash: "gallery", desc: "Sports, arts, boarding" },
      { label: "Faculty", to: "/", hash: "programmes", desc: "1:12 student–teacher ratio" },
    ],
  },
  {
    label: "Admissions",
    links: [
      { label: "Admission process", to: "/admissions", desc: "Four simple steps" },
      { label: "Fees & prospectus", to: "/admissions", hash: "fees", desc: "Structure and downloads" },
      { label: "Apply online", to: "/admissions", hash: "apply", desc: "Start your application" },
    ],
  },
  {
    label: "Campuses & Contact",
    links: [
      { label: "Our campuses", to: "/contact", desc: "Aligarh, Sasni, Hathras" },
      { label: "Enquire", to: "/contact", hash: "enquire", desc: "Talk to the admissions team" },
      { label: "Book a campus tour", to: "/contact", hash: "tour", desc: "Visit us in person" },
    ],
  },
];

export function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      {/* Rebranding banner — states the lineage once, cleanly */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-xs sm:text-[0.8rem]">
          <p className="min-w-0 truncate">
            Pavna School, Aligarh — formerly DPS Aligarh. Same campus, same
            legacy, new name.
          </p>
          <a
            href="tel:+918006409344"
            className="hidden shrink-0 items-center gap-1.5 font-medium underline-offset-4 hover:underline sm:flex"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            +91 8006409344
          </a>
        </div>
      </div>

      <div
        ref={navRef}
        className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3"
        onMouseLeave={() => setOpen(null)}
      >
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span
            className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary font-display text-lg font-bold text-primary-foreground"
            aria-hidden="true"
          >
            P
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-lg font-bold leading-tight">
              Pavna School
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              Aligarh · CBSE
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((group) => (
              <li key={group.label} className="relative">
                <button
                  type="button"
                  aria-expanded={open === group.label}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpen(open === group.label ? null : group.label)
                  }
                  onMouseEnter={() => setOpen(group.label)}
                  className={cn(
                    "press tap flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary",
                    open === group.label && "bg-secondary",
                  )}
                >
                  {group.label}
                  <ChevronDown
                    className={cn(
                      "size-4 transition-transform",
                      open === group.label && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>

                {open === group.label && (
                  <div className="absolute left-0 top-full z-50 w-80 pt-2">
                    <ul className="animate-in fade-in-0 zoom-in-95 rounded-xl border border-border bg-popover p-2 shadow-[var(--shadow-lift)]">
                      {group.links.map((l) => (
                        <li key={l.label + l.hash}>
                          <Link
                            to={l.to}
                            hash={l.hash}
                            onClick={() => setOpen(null)}
                            className="block rounded-lg px-3 py-2.5 hover:bg-secondary"
                          >
                            <span className="block text-sm font-semibold">
                              {l.label}
                            </span>
                            {l.desc && (
                              <span className="block text-xs text-muted-foreground">
                                {l.desc}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
            <li className="ml-2">
              <Link
                to="/admissions"
                hash="apply"
                className="press tap inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground"
              >
                Apply online
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="press tap inline-grid place-items-center rounded-lg border border-border lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <Menu className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden">
          <nav
            aria-label="Mobile"
            className="max-h-[70dvh] overflow-y-auto border-t border-border bg-background px-4 pb-6 pt-2"
          >
            {NAV.map((group) => (
              <details key={group.label} className="border-b border-border">
                <summary className="tap flex cursor-pointer list-none items-center justify-between py-3 font-display text-base font-semibold">
                  {group.label}
                  <ChevronDown className="size-4" aria-hidden="true" />
                </summary>
                <ul className="pb-2">
                  {group.links.map((l) => (
                    <li key={l.label + l.hash}>
                      <Link
                        to={l.to}
                        hash={l.hash}
                        onClick={() => setMobileOpen(false)}
                        className="tap flex items-center rounded-lg px-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <Link
              to="/admissions"
              hash="apply"
              onClick={() => setMobileOpen(false)}
              className="press tap mt-4 flex items-center justify-center rounded-lg bg-accent px-4 font-semibold text-accent-foreground"
            >
              Apply online
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export { X as _X };
