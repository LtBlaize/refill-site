import Image from "next/image";

export default function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Image
      src="/logo.png"
      alt="Samgyupbob"
      width={1000}
      height={696}
      priority={priority}
      className="h-full w-auto drop-shadow-sm"
    />
  );
}