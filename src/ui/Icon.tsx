import type { CSSProperties } from "react";

type Props = {
  src: string;
  size?: number;
  w?: number;
  h?: number;
  /** When set, the SVG is used as a mask and painted in this colour. */
  tint?: string;
  className?: string;
  style?: CSSProperties;
};

// Renders a Figma-exported icon at its exported size. A tint repaints it,
// which lets one asset serve both the grey and the white nav states.
export function Icon({ src, size = 20, w, h, tint, className, style }: Props) {
  const width = w ?? size;
  const height = h ?? size;
  if (tint) {
    return (
      <span
        aria-hidden="true"
        className={className}
        style={{
          display: "inline-block",
          width,
          height,
          flex: "none",
          background: tint,
          WebkitMask: `url("${src}") center / contain no-repeat`,
          mask: `url("${src}") center / contain no-repeat`,
          ...style,
        }}
      />
    );
  }
  return <img src={src} width={width} height={height} alt="" aria-hidden="true" className={className} style={{ flex: "none", ...style }} />;
}
