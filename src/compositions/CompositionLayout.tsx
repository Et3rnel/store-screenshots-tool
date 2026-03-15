import { GradientBackground } from "../backgrounds/GradientBackground";
import { DeviceFrame } from "../device-frame/DeviceFrame";
import { MarketingText } from "../typography/MarketingText";

/** 1080 x 1920 pixels — Google Play Store format */
const COMPOSITION_WIDTH = 1080;
const COMPOSITION_HEIGHT = 1920;

/**
 * devices.css iPhone 14 Pro intrinsic size: 428 x 868 px.
 * We want the device to be ~620px wide → scale ≈ 1.45.
 * The device should overflow the bottom for the classic Store look.
 */
const DEVICE_INTRINSIC_WIDTH = 428;
const DEVICE_TARGET_WIDTH = 620;
const DEVICE_SCALE = DEVICE_TARGET_WIDTH / DEVICE_INTRINSIC_WIDTH; // ~1.448

export interface CompositionTransformSettings {
  phoneScale: number;
  phoneOffsetY: number;
  phoneRotation: number;
  titleScale: number;
  titleOffsetY: number;
  titleRotation: number;
}

export const DEFAULT_TRANSFORMS: CompositionTransformSettings = {
  phoneScale: 1.4,
  phoneOffsetY: 220,
  phoneRotation: 0,
  titleScale: 1.29,
  titleOffsetY: -25,
  titleRotation: 0,
};

export interface CompositionLayoutProps {
  id: string;
  screenshot: string;
  title: string;
  subtitle?: string;
  background: string;
  textStyle: string;
  transforms?: CompositionTransformSettings;
}

export function CompositionLayout({
  screenshot,
  title,
  subtitle,
  background,
  textStyle,
  transforms = DEFAULT_TRANSFORMS,
}: CompositionLayoutProps) {
  return (
    <div
      style={{
        width: COMPOSITION_WIDTH,
        height: COMPOSITION_HEIGHT,
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <GradientBackground preset={background}>
        {/* Marketing text at the top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            paddingTop: 140,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${transforms.titleOffsetY}px) scale(${transforms.titleScale}) rotate(${transforms.titleRotation}deg)`,
            transformOrigin: "center top",
          }}
        >
          <MarketingText
            title={title}
            subtitle={subtitle}
            preset={textStyle}
          />
        </div>

        {/* Device frame — centered horizontally, extending past bottom */}
        <div
          style={{
            position: "absolute",
            top: COMPOSITION_HEIGHT * 0.32,
            left: "50%",
            transform: `translateX(-50%) translateY(${transforms.phoneOffsetY}px) rotate(${transforms.phoneRotation}deg)`,
            transformOrigin: "center center",
          }}
        >
          <DeviceFrame
            screenshotSrc={screenshot}
            scale={DEVICE_SCALE * transforms.phoneScale}
          />
        </div>
      </GradientBackground>
    </div>
  );
}
