import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={
        className ??
        "mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#F5F1E8]/60"
      }
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
            {idx > 0 ? (
              <ChevronRight
                className="h-3.5 w-3.5 text-[#C69A43]/60"
                aria-hidden="true"
              />
            ) : null}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-[#E3C477]"
              >
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-[#E3C477]" : undefined}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
