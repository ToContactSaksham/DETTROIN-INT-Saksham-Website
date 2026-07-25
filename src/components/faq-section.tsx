import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/school-data";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-3xl scroll-mt-28 px-4 py-20"
    >
      <p className="eyebrow">Answers</p>
      <h2 id="faq-heading" className="mt-2">
        Frequently asked questions
      </h2>

      <div className="mt-8 divide-y divide-border border-y border-border">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <h3 className="text-base">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${baseId}-faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="tap flex w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-semibold"
                >
                  {f.q}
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
                <p
                  id={`${baseId}-faq-${i}`}
                  className="pb-5 text-sm text-muted-foreground"
                >
                  {f.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
