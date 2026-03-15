import type { CSSProperties } from "react";
import { BACKGROUNDS } from "./backgrounds";

interface GradientBackgroundProps {
  preset: string;
  children: React.ReactNode;
  style?: CSSProperties;
}

export function GradientBackground({
  preset,
  children,
  style,
}: GradientBackgroundProps) {
  const bg = BACKGROUNDS[preset];
  if (!bg) {
    console.warn(`Unknown background preset: ${preset}`);
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        ...(bg?.style ?? {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
}
