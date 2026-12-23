import art from "@/config/art.json";

export type ArtName =
  | "calendar" | "token" | "stethoscope" | "prescription"
  | "hospital" | "chat" | "lock" | "reports"
  | "wallet" | "ambulance" | "lab" | "pharmacy"
  | "bed" | "staff" | "theatre" | "stock";

type Props = {
  name: ArtName;
  /** Leave empty when the text beside the image already says the same thing. */
  alt: string;
  sizes: string;
  className?: string;
};

const widths = art.widths;
const largest = widths[widths.length - 1];

export function Art({ name, alt, sizes, className = "" }: Props) {
  const src = (width: number) => `/art/${name}-${width}.webp`;
  return (
    // Pre-sized files with srcset: next/image adds nothing to a static export.
    <img
      className={`art ${className}`}
      src={src(largest)}
      srcSet={widths.map((width) => `${src(width)} ${width}w`).join(", ")}
      sizes={sizes}
      width={largest}
      height={largest}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
