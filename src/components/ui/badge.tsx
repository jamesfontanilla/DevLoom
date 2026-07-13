import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "secondary" | "outline" | "accent" | "success";

const badgeStyles: Record<BadgeVariant, string> = {
  default: "bg-slate-950 text-white",
  secondary: "bg-slate-100 text-slate-800",
  outline: "border border-slate-200 bg-white text-slate-700",
  accent: "bg-amber-100 text-amber-950",
  success: "bg-emerald-100 text-emerald-950",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        badgeStyles[variant],
        className,
      )}
      {...props}
    />
  );
}

