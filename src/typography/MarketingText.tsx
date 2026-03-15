import type { CSSProperties } from "react";
import { TEXT_STYLES } from "./text-styles";

interface MarketingTextProps {
  title: string;
  subtitle?: string;
  preset: string;
  style?: CSSProperties;
}

export function MarketingText({
  title,
  subtitle,
  preset,
  style,
}: MarketingTextProps) {
  const textStyle = TEXT_STYLES[preset];
  if (!textStyle) {
    console.warn(`Unknown text style preset: ${preset}`);
  }

  return (
    <div
      style={{
        textAlign: "center",
        padding: "0 40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        maxWidth: 800,
        width: "100%",
        ...(textStyle?.containerStyle ?? {}),
        ...style,
      }}
    >
      <div style={textStyle?.titleStyle ?? { color: "#fff", fontSize: 52 }}>
        {title}
      </div>
      {subtitle && (
        <div style={textStyle?.subtitleBoxStyle}>
          <div
            style={
              textStyle?.subtitleStyle ?? {
                color: "#fff",
                fontSize: 52,
              }
            }
          >
            {subtitle}
          </div>
        </div>
      )}
    </div>
  );
}
