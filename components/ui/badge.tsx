import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
