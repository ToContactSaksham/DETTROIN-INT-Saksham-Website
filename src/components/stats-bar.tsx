import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/school-data";

function useInViewOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  return { ref, seen };
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { ref, seen } = useInViewOnce<HTMLSpanElement>();
  const [n, setN] = useState(value);

  useEffect(() => {
    if (!seen) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setN(value);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value]);

  return (
    <span ref={ref} className="font-display text-3xl font-bold tabular-nums sm:text-4xl">
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  return (
    <section aria-labelledby="impact-heading" className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <h2 id="impact-heading" className="sr-only">
          Pavna School by the numbers
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <Counter value={s.value} suffix={s.suffix} />
                <span className="mt-1 block text-sm text-muted-foreground">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
