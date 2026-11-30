import Image from "next/image";
import { PHOTOS, type PhotoKey } from "@/lib/photos";

type Props = {
  slot: PhotoKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Override the slot's aspect ratio. Pass "css" to size it with aspect-* classes in className instead. */
  ratio?: string;
};

export default function Photo({ slot, className = "", sizes = "100vw", priority = false, ratio }: Props) {
  const p = PHOTOS[slot];
  const r = ratio ?? p.ratio;
  const style = r === "css" ? undefined : { aspectRatio: r };

  if (p.src) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={style}>
        <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }

  // Staging placeholder: clearly labeled so it can't be mistaken for a real photo.
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center overflow-hidden border border-gold/50 bg-cream-dark ${className}`}
      style={{
        ...style,
        backgroundImage:
          "repeating-linear-gradient(135deg, rgb(42 29 23 / 0.05) 0 1px, transparent 1px 14px)",
      }}
    >
      <div className="px-3 text-center">
        <span className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-muted">
          Placeholder photo
        </span>
        <span className="mt-1 block text-xs font-semibold text-charcoal-muted/80">{p.label}</span>
      </div>
    </div>
  );
}