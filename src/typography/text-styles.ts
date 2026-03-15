import type { CSSProperties } from "react";

export interface TextStylePreset {
  name: string;
  containerStyle?: CSSProperties;
  titleStyle: CSSProperties;
  subtitleBoxStyle?: CSSProperties;
  subtitleStyle: CSSProperties;
}

const baseTitle: CSSProperties = {
  color: "#FFFFFF",
  fontWeight: 800,
  fontSize: 52,
  lineHeight: 1.05,
  letterSpacing: "-0.03em",
  maxWidth: 720,
};

const baseSubtitleBox: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: 48,
  padding: "10px 18px",
  borderRadius: 999,
};

const baseSubtitle: CSSProperties = {
  color: "#FFFFFF",
  fontWeight: 700,
  fontSize: 22,
  lineHeight: 1,
  letterSpacing: "0.02em",
  textTransform: "uppercase",
};

export const TEXT_STYLES: Record<string, TextStylePreset> = {
  "bold-white": {
    name: "Bold white",
    titleStyle: {
      ...baseTitle,
      fontSize: 72,
      textShadow: "0 10px 30px rgba(15, 23, 42, 0.28)",
    },
    subtitleStyle: {
      ...baseTitle,
      fontSize: 64,
      fontWeight: 700,
      color: "rgba(255,255,255,0.9)",
      textShadow: "0 10px 30px rgba(15, 23, 42, 0.28)",
    },
  },
  "gradient-text": {
    name: "Gradient text",
    titleStyle: {
      ...baseTitle,
      fontSize: 70,
      background: "linear-gradient(135deg, #FFFFFF 0%, #DDD6FE 50%, #A5F3FC 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
    subtitleStyle: {
      ...baseTitle,
      fontSize: 62,
      fontWeight: 700,
      background: "linear-gradient(135deg, #E9D5FF 0%, #818CF8 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
  },
  outlined: {
    name: "Outlined",
    titleStyle: {
      ...baseTitle,
      fontSize: 72,
      color: "transparent",
      WebkitTextStroke: "2px rgba(255,255,255,0.92)",
    },
    subtitleStyle: {
      ...baseTitle,
      fontSize: 64,
      fontWeight: 700,
    },
  },
  "neon-glow": {
    name: "Neon glow",
    titleStyle: {
      ...baseTitle,
      fontSize: 72,
      textShadow:
        "0 0 10px rgba(255,255,255,0.55), 0 0 32px rgba(56, 189, 248, 0.28)",
    },
    subtitleStyle: {
      ...baseTitle,
      fontSize: 64,
      fontWeight: 700,
      color: "rgba(255,255,255,0.86)",
      textShadow: "0 0 24px rgba(167, 139, 250, 0.28)",
    },
  },
  "signal-pill": {
    name: "Signal pill",
    containerStyle: {
      gap: 18,
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 78,
      fontFamily: '"Avenir Next", "Inter", sans-serif',
      textShadow: "0 14px 34px rgba(15, 23, 42, 0.28)",
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "rgba(255,255,255,0.16)",
      border: "1px solid rgba(255,255,255,0.22)",
      boxShadow: "0 10px 30px rgba(15, 23, 42, 0.16)",
      backdropFilter: "blur(12px)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#F8FAFC",
    },
  },
  "glass-plaque": {
    name: "Glass plaque",
    containerStyle: {
      maxWidth: 760,
      gap: 16,
      padding: "30px 34px 26px",
      borderRadius: 32,
      background: "linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08))",
      border: "1px solid rgba(255,255,255,0.18)",
      boxShadow: "0 20px 48px rgba(15, 23, 42, 0.18)",
      backdropFilter: "blur(18px)",
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 74,
      fontFamily: '"Avenir Next Condensed", "Arial Narrow", sans-serif',
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "rgba(15,23,42,0.72)",
      border: "1px solid rgba(255,255,255,0.12)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      letterSpacing: "0.08em",
    },
  },
  "editorial-ribbon": {
    name: "Editorial ribbon",
    containerStyle: {
      alignItems: "flex-start",
      textAlign: "left",
      gap: 14,
      maxWidth: 760,
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 82,
      fontFamily: '"Georgia", "Times New Roman", serif',
      fontWeight: 700,
      lineHeight: 0.98,
      textShadow: "0 10px 26px rgba(15, 23, 42, 0.18)",
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      padding: "12px 20px",
      borderRadius: 14,
      background: "#F8FAFC",
      boxShadow: "0 12px 24px rgba(15, 23, 42, 0.15)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#0F172A",
      fontFamily: '"Trebuchet MS", "Avenir Next", sans-serif',
      fontWeight: 800,
    },
  },
  "aurora-chip": {
    name: "Aurora chip",
    containerStyle: {
      gap: 16,
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 76,
      background: "linear-gradient(135deg, #FFFFFF 0%, #E0E7FF 40%, #A5F3FC 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      textShadow: "0 14px 34px rgba(15, 23, 42, 0.18)",
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "linear-gradient(135deg, rgba(255,255,255,0.2), rgba(191,219,254,0.18))",
      border: "1px solid rgba(255,255,255,0.22)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.32), 0 16px 30px rgba(30, 41, 59, 0.16)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#E0F2FE",
    },
  },
  "midnight-tag": {
    name: "Midnight tag",
    containerStyle: {
      gap: 18,
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 76,
      fontFamily: '"Avenir Next", "Inter", sans-serif',
      fontWeight: 900,
      textShadow: "0 14px 32px rgba(15, 23, 42, 0.3)",
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "rgba(2, 6, 23, 0.8)",
      border: "1px solid rgba(255,255,255,0.16)",
      boxShadow: "0 16px 30px rgba(2, 6, 23, 0.28)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#93C5FD",
      letterSpacing: "0.1em",
    },
  },
  "outline-badge": {
    name: "Outline badge",
    containerStyle: {
      gap: 16,
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 78,
      color: "transparent",
      WebkitTextStroke: "2px rgba(255,255,255,0.96)",
      fontFamily: '"Avenir Next Condensed", "Arial Narrow", sans-serif',
      textTransform: "uppercase",
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "#FFFFFF",
      boxShadow: "0 14px 28px rgba(15, 23, 42, 0.18)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#111827",
      fontWeight: 900,
      letterSpacing: "0.12em",
    },
  },
  "soft-card": {
    name: "Soft card",
    containerStyle: {
      gap: 16,
      padding: "26px 28px 22px",
      borderRadius: 28,
      background: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.14)",
      boxShadow: "0 18px 42px rgba(15, 23, 42, 0.14)",
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 72,
      fontFamily: '"Trebuchet MS", "Avenir Next", sans-serif',
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "rgba(255,255,255,0.92)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#1E293B",
    },
  },
  "neon-ticket": {
    name: "Neon ticket",
    containerStyle: {
      gap: 18,
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 76,
      fontFamily: '"Avenir Next", "Inter", sans-serif',
      textShadow:
        "0 0 8px rgba(255,255,255,0.42), 0 0 30px rgba(34,211,238,0.28), 0 0 70px rgba(168,85,247,0.14)",
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "rgba(8, 15, 36, 0.86)",
      border: "1px solid rgba(34,211,238,0.45)",
      boxShadow: "0 0 0 1px rgba(168,85,247,0.22), 0 0 30px rgba(34,211,238,0.18)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#67E8F9",
    },
  },
  "mono-sticker": {
    name: "Mono sticker",
    containerStyle: {
      gap: 16,
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 74,
      fontFamily: '"Arial Black", "Avenir Next", sans-serif',
      fontWeight: 900,
      textTransform: "uppercase",
      lineHeight: 0.96,
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "#111827",
      border: "2px solid rgba(255,255,255,0.95)",
      boxShadow: "6px 6px 0 rgba(255,255,255,0.16)",
      borderRadius: 18,
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#FFFFFF",
      letterSpacing: "0.1em",
    },
  },
  "sunset-chip": {
    name: "Sunset chip",
    containerStyle: {
      gap: 16,
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 78,
      fontFamily: '"Avenir Next", "Inter", sans-serif',
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "linear-gradient(135deg, #F97316 0%, #FB7185 100%)",
      boxShadow: "0 18px 30px rgba(249, 115, 22, 0.26)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#FFF7ED",
      fontWeight: 800,
    },
  },
  "luxe-plaque": {
    name: "Luxe plaque",
    containerStyle: {
      gap: 18,
    },
    titleStyle: {
      ...baseTitle,
      fontSize: 80,
      fontFamily: '"Georgia", "Times New Roman", serif',
      fontWeight: 700,
      color: "#F8FAFC",
    },
    subtitleBoxStyle: {
      ...baseSubtitleBox,
      background: "rgba(146, 64, 14, 0.36)",
      border: "1px solid rgba(251, 191, 36, 0.38)",
      boxShadow: "0 14px 32px rgba(120, 53, 15, 0.22)",
    },
    subtitleStyle: {
      ...baseSubtitle,
      color: "#FEF3C7",
    },
  },
};

export const TITLE_LAB_PRESET_IDS = [
  "signal-pill",
  "glass-plaque",
  "editorial-ribbon",
  "aurora-chip",
  "midnight-tag",
  "outline-badge",
  "soft-card",
  "neon-ticket",
  "mono-sticker",
  "sunset-chip",
  "luxe-plaque",
];
