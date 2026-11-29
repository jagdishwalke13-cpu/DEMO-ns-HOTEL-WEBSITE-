import { cn } from "@/lib/utilities";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  as = "h2",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const HeadingTag = as;

  return (
    <div
      className={cn(
        "space-y-4",
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      <p className="nd-eyebrow">{eyebrow}</p>
      <HeadingTag
        id={headingId}
        className={as === "h1" ? "nd-heading-hero" : "nd-heading-section"}
      >
        {title}
      </HeadingTag>
      <div
        className={cn("nd-divider-gold", isCentered ? "mx-auto" : "mr-auto")}
        aria-hidden="true"
      />
      {description ? <p className="nd-body pt-1">{description}</p> : null}
    </div>
  );
}
