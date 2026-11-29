import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utilities";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

export function Container({
  children,
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component className={cn("nd-container", className)}>{children}</Component>
  );
}
