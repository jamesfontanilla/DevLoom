import type { ThemeKey, ThemePreset } from "@/types/devloom";

export const themePresets: ThemePreset[] = [
  {
    key: "minimal",
    name: "Minimal",
    description: "Bright canvas, crisp borders, and calm spacing.",
    frameClass: "border-slate-200 bg-white text-slate-950 shadow-card",
    accentClass: "from-slate-900 to-slate-600",
    heroClass: "from-white via-slate-50 to-slate-100",
  },
  {
    key: "terminal",
    name: "Terminal",
    description: "Dark shell, neon accents, and a code-forward feel.",
    frameClass: "border-emerald-400/20 bg-[#08111d] text-slate-100 shadow-[0_24px_80px_rgba(15,23,42,0.35)]",
    accentClass: "from-emerald-400 to-lime-300",
    heroClass: "from-[#0e1726] via-[#08111d] to-[#030712]",
  },
  {
    key: "glass",
    name: "Glass",
    description: "Soft blur, layered cards, and a premium SaaS look.",
    frameClass: "border-white/60 bg-white/70 text-slate-950 shadow-card backdrop-blur-xl",
    accentClass: "from-cyan-500 to-sky-400",
    heroClass: "from-cyan-50 via-white to-slate-100",
  },
  {
    key: "professional",
    name: "Professional",
    description: "Editorial layout with an investor-ready tone.",
    frameClass: "border-stone-200 bg-[#fbf7f1] text-stone-950 shadow-card",
    accentClass: "from-stone-900 to-stone-600",
    heroClass: "from-[#fffaf4] via-[#fbf7f1] to-[#f3ede4]",
  },
  {
    key: "hacker",
    name: "Hacker",
    description: "Deep matrix-inspired styling with sharp contrast.",
    frameClass: "border-lime-400/25 bg-[#020b05] text-lime-100 shadow-[0_24px_80px_rgba(5,46,22,0.45)]",
    accentClass: "from-lime-400 to-emerald-300",
    heroClass: "from-[#02110a] via-[#020b05] to-black",
  },
];

export function getThemePreset(theme: ThemeKey) {
  return themePresets.find((preset) => preset.key === theme) ?? themePresets[0];
}

