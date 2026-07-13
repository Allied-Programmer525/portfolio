import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export function GlassCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass glass-hover rounded-xl2 p-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
