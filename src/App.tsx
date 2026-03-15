import { useRef, useState, type ComponentProps } from "react";
import { toPng } from "html-to-image";
import {
  CompositionLayout,
  DEFAULT_TRANSFORMS,
  type CompositionTransformSettings,
} from "./compositions/CompositionLayout";
import { COMPOSITIONS } from "./config/compositions";

const THUMBNAIL_SCALE = 0.25;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function readNumberParam(params: URLSearchParams, key: string, fallback: number) {
  const raw = params.get(key);
  if (!raw) {
    return fallback;
  }

  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function getTransformsFromParams(
  params: URLSearchParams,
): CompositionTransformSettings {
  return {
    phoneScale: clamp(
      readNumberParam(params, "phoneScale", DEFAULT_TRANSFORMS.phoneScale),
      0.7,
      1.4,
    ),
    phoneOffsetY: clamp(
      readNumberParam(params, "phoneY", DEFAULT_TRANSFORMS.phoneOffsetY),
      -220,
      220,
    ),
    phoneRotation: clamp(
      readNumberParam(params, "phoneRotate", DEFAULT_TRANSFORMS.phoneRotation),
      -12,
      12,
    ),
    titleScale: clamp(
      readNumberParam(params, "titleScale", DEFAULT_TRANSFORMS.titleScale),
      0.7,
      1.4,
    ),
    titleOffsetY: clamp(
      readNumberParam(params, "titleY", DEFAULT_TRANSFORMS.titleOffsetY),
      -220,
      220,
    ),
    titleRotation: clamp(
      readNumberParam(params, "titleRotate", DEFAULT_TRANSFORMS.titleRotation),
      -12,
      12,
    ),
  };
}

function getComposition(compositionId: string | null) {
  return COMPOSITIONS.find((composition) => composition.id === compositionId);
}

function navigateTo(url: string) {
  window.location.href = url;
}

function getPreviewUrl({
  compositionId,
  transforms,
}: {
  compositionId: string;
  transforms?: CompositionTransformSettings;
}) {
  const params = new URLSearchParams();
  params.set("composition", compositionId);

  if (transforms) {
    params.set("phoneScale", transforms.phoneScale.toFixed(2));
    params.set("phoneY", String(Math.round(transforms.phoneOffsetY)));
    params.set("phoneRotate", String(Math.round(transforms.phoneRotation)));
    params.set("titleScale", transforms.titleScale.toFixed(2));
    params.set("titleY", String(Math.round(transforms.titleOffsetY)));
    params.set("titleRotate", String(Math.round(transforms.titleRotation)));
  }

  return `/?${params.toString()}`;
}

function ControlSlider({
  label,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label
      style={{
        display: "grid",
        gap: 8,
      }}
    >
      <span
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 12,
          color: "#E2E8F0",
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        <span>{label}</span>
        <span style={{ color: "rgba(255,255,255,0.7)" }}>{value.toFixed(2)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function PreviewCard({
  composition,
  transforms,
  onChange,
  onReset,
}: {
  composition: (typeof COMPOSITIONS)[number];
  transforms: CompositionTransformSettings;
  onChange: (patch: Partial<CompositionTransformSettings>) => void;
  onReset: () => void;
}) {
  const exportRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const preview: ComponentProps<typeof CompositionLayout> = {
    ...composition,
    transforms,
  };

  async function handleDownload() {
    if (!exportRef.current || isDownloading) {
      return;
    }

    try {
      setIsDownloading(true);
      const dataUrl = await toPng(exportRef.current, {
        cacheBust: true,
        pixelRatio: 1,
      });
      const link = document.createElement("a");
      link.download = `${composition.id}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Unable to download composition", error);
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <div
      style={{
        width: 1080 * THUMBNAIL_SCALE,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginBottom: 10,
        }}
      >
        <div>
          <div
            style={{
              color: "#F8FAFC",
              fontSize: 14,
              fontWeight: 800,
              fontFamily: '"Avenir Next", "Inter", sans-serif',
            }}
          >
            {composition.id}
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: 12,
              marginTop: 3,
            }}
          >
            PNG 1080x1920
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          disabled={isDownloading}
          style={{
            padding: "8px 12px",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.14)",
            background: isDownloading ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.06)",
            color: "#F8FAFC",
            fontSize: 12,
            fontWeight: 700,
            cursor: isDownloading ? "progress" : "pointer",
          }}
        >
          {isDownloading ? "Preparing..." : "Download"}
        </button>
      </div>

      <button
        type="button"
        onClick={() =>
          navigateTo(
            getPreviewUrl({
              compositionId: composition.id,
              transforms,
            }),
          )
        }
        style={{
          display: "block",
          width: 1080 * THUMBNAIL_SCALE,
          height: 1920 * THUMBNAIL_SCALE,
          overflow: "hidden",
          background: "transparent",
          border: 0,
          padding: 0,
          cursor: "pointer",
          borderRadius: 12,
        }}
      >
        <div
          style={{
            transform: `scale(${THUMBNAIL_SCALE})`,
            transformOrigin: "top left",
            width: 1080,
            height: 1920,
          }}
        >
          <CompositionLayout {...preview} />
        </div>
      </button>

      <div
        style={{
          display: "grid",
          gap: 12,
          marginTop: 10,
          padding: 16,
          borderRadius: 18,
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div>
            <div
              style={{
                color: "rgba(255,255,255,0.62)",
                fontSize: 12,
              }}
            >
              Click preview for full-size capture
            </div>
          </div>

          <button
            type="button"
            onClick={onReset}
            style={{
              padding: "8px 10px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.06)",
              color: "#F8FAFC",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        </div>

        <div
          style={{
            color: "#FFFFFF",
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Smartphone
        </div>
        <ControlSlider
          label="Rotation"
          min={-12}
          max={12}
          step={1}
          value={transforms.phoneRotation}
          onChange={(value) => onChange({ phoneRotation: value })}
        />

        <div
          style={{
            color: "#FFFFFF",
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginTop: 4,
          }}
        >
          Titles
        </div>
        <ControlSlider
          label="Scale"
          min={0.7}
          max={1.4}
          step={0.01}
          value={transforms.titleScale}
          onChange={(value) => onChange({ titleScale: value })}
        />
        <ControlSlider
          label="Y offset"
          min={-220}
          max={220}
          step={1}
          value={transforms.titleOffsetY}
          onChange={(value) => onChange({ titleOffsetY: value })}
        />
        <ControlSlider
          label="Rotation"
          min={-12}
          max={12}
          step={1}
          value={transforms.titleRotation}
          onChange={(value) => onChange({ titleRotation: value })}
        />
      </div>

      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: -10000,
          width: 1080,
          height: 1920,
          pointerEvents: "none",
        }}
      >
        <div ref={exportRef} style={{ width: 1080, height: 1920 }}>
          <CompositionLayout {...preview} />
        </div>
      </div>
    </div>
  );
}

function Gallery() {
  const [transformMap, setTransformMap] = useState<
    Record<string, CompositionTransformSettings>
  >(() =>
    Object.fromEntries(
      COMPOSITIONS.map((composition) => [composition.id, DEFAULT_TRANSFORMS]),
    ),
  );

  function updateTransforms(
    compositionId: string,
    patch: Partial<CompositionTransformSettings>,
  ) {
    setTransformMap((current) => ({
      ...current,
      [compositionId]: {
        ...current[compositionId],
        ...patch,
      },
    }));
  }

  function resetTransforms(compositionId: string) {
    setTransformMap((current) => ({
      ...current,
      [compositionId]: DEFAULT_TRANSFORMS,
    }));
  }

  return (
    <div style={{ padding: 40 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 20,
          flexWrap: "wrap",
          marginBottom: 24,
        }}
      >
        <div>
          <h1
            style={{
              color: "#fff",
              fontSize: 32,
              fontWeight: 800,
              marginBottom: 12,
              marginTop: 0,
              fontFamily: '"Avenir Next", "Inter", sans-serif',
              letterSpacing: "-0.03em",
            }}
          >
            Store screenshots gallery
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: 14,
              marginBottom: 0,
              maxWidth: 860,
              lineHeight: 1.5,
            }}
          >
            Adjust each screen directly in the gallery, then click a preview to
            open that exact composition in full size (1080x1920).
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 24,
          overflowX: "auto",
          alignItems: "flex-start",
          paddingBottom: 20,
        }}
      >
        {COMPOSITIONS.map((composition) => (
          <PreviewCard
            key={composition.id}
            composition={composition}
            transforms={transformMap[composition.id] ?? DEFAULT_TRANSFORMS}
            onChange={(patch) => updateTransforms(composition.id, patch)}
            onReset={() => resetTransforms(composition.id)}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  const params = new URLSearchParams(window.location.search);
  const compositionId = params.get("composition");
  const transforms = getTransformsFromParams(params);

  if (compositionId) {
    const config = getComposition(compositionId);

    if (!config) {
      return (
        <div style={{ color: "#fff", padding: 40 }}>
          <h1>Composition not found: {compositionId}</h1>
          <p>Available compositions:</p>
          <ul>
            {COMPOSITIONS.map((composition) => (
              <li key={composition.id}>
                <button
                  type="button"
                  onClick={() => navigateTo(`/?composition=${composition.id}`)}
                  style={{
                    color: "#818CF8",
                    background: "transparent",
                    border: 0,
                    padding: 0,
                    cursor: "pointer",
                  }}
                >
                  {composition.id}
                </button>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    const preview: ComponentProps<typeof CompositionLayout> = {
      ...config,
      transforms,
    };

    return (
      <div
        style={{
          width: 1080,
          height: 1920,
          overflow: "hidden",
        }}
      >
        <CompositionLayout {...preview} />
      </div>
    );
  }

  return <Gallery />;
}

export default App;
