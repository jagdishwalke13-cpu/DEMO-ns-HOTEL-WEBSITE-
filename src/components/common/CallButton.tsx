import { Phone } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getTelHref } from "@/lib/utilities";
import { Button } from "./Button";

interface CallButtonProps {
  label?: string;
  hideWhenUnconfigured?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function CallButton({
  label = "Call Reception",
  hideWhenUnconfigured = true,
  variant = "secondary",
  size = "md",
  className,
}: CallButtonProps) {
  const telHref = getTelHref(HOTEL_CONFIG.contact.receptionPhone);

  if (!telHref) {
    if (hideWhenUnconfigured) return null;
    return null;
  }

  return (
    <Button
      href={telHref}
      variant={variant}
      size={size}
      className={className}
      aria-label={`Call ${HOTEL_CONFIG.brand.fullName} reception`}
    >
      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
