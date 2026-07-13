"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { themePresets } from "@/lib/themes";
import type { ThemeKey } from "@/types/devloom";

interface ThemeGalleryProps {
  value: ThemeKey;
  onChange: (theme: ThemeKey) => void;
}

export function ThemeGallery({ value, onChange }: ThemeGalleryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {themePresets.map((theme) => {
        const selected = theme.key === value;

        return (
          <button
            key={theme.key}
            type="button"
            onClick={() => onChange(theme.key)}
            className={cn(
              "group rounded-[1.6rem] border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-card",
              selected ? "border-teal-500 ring-2 ring-teal-500/20" : "border-slate-200 bg-white",
              theme.frameClass,
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">{theme.name}</p>
                <p className="mt-1 text-sm leading-6 opacity-80">{theme.description}</p>
              </div>
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold",
                  selected
                    ? "border-teal-500 bg-teal-500 text-white"
                    : "border-slate-200 bg-white/80 text-slate-500",
                )}
              >
                {selected ? <Check className="h-4 w-4" /> : theme.name.slice(0, 1)}
              </span>
            </div>

            <div className="mt-4 flex gap-2">
              <span className={cn("h-2.5 flex-1 rounded-full bg-gradient-to-r", theme.accentClass)} />
              <span className="h-2.5 flex-1 rounded-full bg-slate-200/80" />
              <span className="h-2.5 flex-1 rounded-full bg-slate-300/70" />
            </div>
          </button>
        );
      })}
    </div>
  );
}

