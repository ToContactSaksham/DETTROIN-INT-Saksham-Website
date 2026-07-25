import { Link } from "@tanstack/react-router";
import { CalendarDays, FileText, MessageSquare, Phone } from "lucide-react";

/* Persistent quick-action bar: the four conversion paths, always reachable. */
export function QuickActionBar() {
  const actions = [
    {
      label: "Enquire",
      icon: MessageSquare,
      to: "/contact" as const,
      hash: "enquire",
    },
    {
      label: "Apply",
      icon: FileText,
      to: "/admissions" as const,
      hash: "apply",
      primary: true,
    },
    {
      label: "Campus tour",
      icon: CalendarDays,
      to: "/contact" as const,
      hash: "tour",
    },
  ];

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur md:inset-x-auto md:bottom-8 md:right-6 md:rounded-2xl md:border md:px-2 md:py-2 md:shadow-[var(--shadow-lift)]">
      <ul className="mx-auto flex max-w-md items-stretch gap-2 md:max-w-none md:flex-col">
        {actions.map((a) => (
          <li key={a.label} className="flex-1">
            <Link
              to={a.to}
              hash={a.hash}
              aria-label={a.label}
              className={`press tap flex h-full flex-col items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold md:flex-row md:justify-start md:gap-2 md:text-sm ${
                a.primary
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              <a.icon className="size-5 shrink-0" aria-hidden="true" />
              <span>{a.label}</span>
            </Link>
          </li>
        ))}
        <li className="flex-1">
          <a
            href="tel:+918006409344"
            aria-label="Call Pavna School Aligarh on +91 8006409344"
            className="press tap flex h-full flex-col items-center justify-center gap-1 rounded-xl bg-secondary px-3 py-2 text-xs font-semibold text-secondary-foreground md:flex-row md:justify-start md:gap-2 md:text-sm"
          >
            <Phone className="size-5 shrink-0" aria-hidden="true" />
            <span>Call us</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
