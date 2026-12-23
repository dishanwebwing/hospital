import meta from "@/config/art.json";

export type ArtName = keyof typeof meta;

type Props = {
  name: ArtName;
  /** Leave empty when the text beside the image already says the same thing. */
  alt: string;
  sizes: string;
  float?: boolean;
  eager?: boolean;
  className?: string;
};

export function Art({ name, alt, sizes, float, eager, className = "" }: Props) {
  const { w, h, widths } = meta[name];
  const src = (width: number) => `/art/${name}-${width}.webp`;
  return (
    // Pre-sized files with srcset: next/image adds nothing to a static export.
    <img
      className={`art ${float ? "float" : ""} ${className}`}
      src={src(widths[widths.length - 1])}
      srcSet={widths.map((width) => `${src(width)} ${width}w`).join(", ")}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
