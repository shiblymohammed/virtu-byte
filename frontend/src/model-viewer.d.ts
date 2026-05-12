/* eslint-disable @typescript-eslint/no-empty-object-type */
import "react";

interface ModelViewerAttributes {
  src?: string;
  alt?: string;
  "auto-rotate"?: boolean | string;
  "camera-controls"?: boolean | string;
  ar?: boolean | string;
  "ar-modes"?: string;
  "ar-scale"?: string;
  loading?: "auto" | "lazy" | "eager";
  reveal?: "auto" | "interaction" | "manual";
  "shadow-intensity"?: string;
  "shadow-softness"?: string;
  exposure?: string;
  poster?: string;
  style?: React.CSSProperties;
  className?: string;
  suppressHydrationWarning?: boolean;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & ModelViewerAttributes,
        HTMLElement
      >;
    }
  }
}
