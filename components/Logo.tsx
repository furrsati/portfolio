/** A product's real app icon, as a rounded tile. */
export default function Logo({ src, name, size = 28, className = "" }: { src: string; name: string; size?: number; className?: string }) {
  return (
    // Tiny static PNGs (192px): a plain <img> is lighter than next/image here.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name ? `${name} logo` : ""}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={`block shrink-0 rounded-[24%] ring-1 ring-black/[0.06] ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
