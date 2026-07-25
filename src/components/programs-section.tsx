import { useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { PROGRAMS } from "@/lib/school-data";
import { cn } from "@/lib/utils";

/*
 * One programmes section only — tab panel on desktop (ARIA tablist with
 * roving focus), vertical accordion on mobile. No duplicated card stack.
 */
export function ProgramsSection() {
  const [active, setActive] = useState(PROGRAMS[0].id);
  const [openMobile, setOpenMobile] = useState<string | null>(PROGRAMS[0].id);
  const baseId = useId();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const current = PROGRAMS.find((p) => p.id === active) ?? PROGRAMS[0];

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const last = PROGRAMS.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(PROGRAMS[next].id);
    tabsRef.current[next]?.focus();
  }

  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20"
    >
      <p className="eyebrow">Academics & life</p>
      <h2 id="programmes-heading" className="mt-2 max-w-2xl">
        A learning path built on academics, character and craft
      </h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Explore what a week at Pavna actually looks like — from robotics builds
        to the stage, the field and the boarding house.
      </p>

      {/* Desktop: tabs */}
      <div className="mt-10 hidden lg:grid lg:grid-cols-[16rem_1fr] lg:gap-10">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Programmes at Pavna School"
          className="flex flex-col gap-1"
        >
          {PROGRAMS.map((p, i) => (
            <button
              key={p.id}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              role="tab"
              id={`${baseId}-tab-${p.id}`}
              aria-selected={active === p.id}
              aria-controls={`${baseId}-panel-${p.id}`}
              tabIndex={active === p.id ? 0 : -1}
              onClick={() => setActive(p.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "tap rounded-xl px-4 text-left font-display text-sm font-semibold transition-colors",
                active === p.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              {p.tab}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel-${current.id}`}
          aria-labelledby={`${baseId}-tab-${current.id}`}
          tabIndex={0}
          className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-soft)]"
        >
          <h3>{current.title}</h3>
          <p className="mt-3 max-w-2xl text-muted-foreground">{current.body}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {current.points.map((pt) => (
              <li
                key={pt}
                className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground"
              >
                <Check className="size-4 text-accent" aria-hidden="true" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile: accordion, no horizontal scrolling */}
      <div className="mt-8 divide-y divide-border border-y border-border lg:hidden">
        {PROGRAMS.map((p) => {
          const isOpen = openMobile === p.id;
          return (
            <div key={p.id}>
              <h3 className="text-base">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${baseId}-acc-${p.id}`}
                  onClick={() => setOpenMobile(isOpen ? null : p.id)}
                  className="tap flex w-full items-center justify-between gap-4 py-3 text-left font-display text-base font-semibold"
                >
                  {p.title}
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 transition-transform",
                      isOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {isOpen && (
                <div id={`${baseId}-acc-${p.id}`} className="pb-5">
                  <p className="text-sm text-muted-foreground">{p.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.points.map((pt) => (
                      <li
                        key={pt}
                        className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs text-secondary-foreground"
                      >
                        <Check className="size-3.5 text-accent" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
