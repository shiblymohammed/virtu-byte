import "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerJSX & React.HTMLAttributes<HTMLElement>;
    }
  }
}

interface ModelViewerJSX {
  src?: string;
  alt?: string;
  ar?: boolean;
  "ar-modes"?: string;
  "ar-scale"?: string;
  "auto-rotate"?: boolean;
  autoRotate?: boolean;
  "camera-controls"?: boolean;
  cameraControls?: boolean;
  "camera-orbit"?: string;
  "camera-target"?: string;
  "environment-image"?: string;
  exposure?: string;
  "field-of-view"?: string;
  "interaction-prompt"?: string;
  "interaction-prompt-style"?: string;
  "interaction-prompt-threshold"?: string;
  loading?: string;
  poster?: string;
  reveal?: string;
  "shadow-intensity"?: string;
  "shadow-softness"?: string;
  "skybox-image"?: string;
  style?: React.CSSProperties;
  suppressHydrationWarning?: boolean;
}

export {};
