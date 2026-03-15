import { useState } from "react";
import "devices.css/dist/devices.min.css";
import "./device-frame.css";

interface DeviceFrameProps {
  screenshotSrc: string;
  /** Scale factor to fit the device within the composition. Default 0.85 */
  scale?: number;
}

const PLACEHOLDER_SRC = "/screenshots/raw/placeholder.svg";

export function DeviceFrame({ screenshotSrc, scale = 0.85 }: DeviceFrameProps) {
  const [src, setSrc] = useState(screenshotSrc);

  return (
    <div className="device-frame-wrapper">
      <div
        className="device device-iphone-14-pro"
        style={{ transform: `scale(${scale})` }}
      >
        <div className="device-frame">
          {/* Vite mini-project: native img is intentional here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="device-screen"
            src={src}
            alt=""
            onError={() => {
              if (src !== PLACEHOLDER_SRC) {
                setSrc(PLACEHOLDER_SRC);
              }
            }}
          />
        </div>
        <div className="device-stripe"></div>
        <div className="device-header"></div>
        <div className="device-sensors"></div>
        <div className="device-btns"></div>
        <div className="device-power"></div>
      </div>
    </div>
  );
}
