import type { CSSProperties } from "react";

export interface BackgroundPreset {
  name: string;
  style: CSSProperties;
}

export const BACKGROUNDS: Record<string, BackgroundPreset> = {
  "gradient-indigo": {
    name: "Indigo → Violet",
    style: {
      background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #A855F7 100%)",
    },
  },
  "gradient-ocean": {
    name: "Ocean blue → Cyan",
    style: {
      background: "linear-gradient(135deg, #1E3A8A 0%, #0EA5E9 50%, #22D3EE 100%)",
    },
  },
  "gradient-sunset": {
    name: "Sunset orange → Rose",
    style: {
      background: "linear-gradient(135deg, #EA580C 0%, #E11D48 50%, #DB2777 100%)",
    },
  },
  "gradient-forest": {
    name: "Emerald → Teal",
    style: {
      background: "linear-gradient(135deg, #059669 0%, #0D9488 50%, #06B6D4 100%)",
    },
  },
  "gradient-dark": {
    name: "Dark anthracite",
    style: {
      background: "linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)",
    },
  },
  "mesh-aurora": {
    name: "Aurora borealis",
    style: {
      background:
        "radial-gradient(ellipse at 20% 50%, #6366F180 0%, transparent 50%), " +
        "radial-gradient(ellipse at 80% 20%, #22D3EE80 0%, transparent 50%), " +
        "radial-gradient(ellipse at 50% 80%, #A855F780 0%, transparent 50%), " +
        "linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)",
    },
  },
};
