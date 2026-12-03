import Image from "next/image";

export default function HeroMedia() {
  return (
    <Image
      src="/images/hero-1400.webp"
      alt="Yogastunde mit Beate in einer offenen Bambus-Shala am Meer"
      fill
      priority
      sizes="100vw"
      className="hero-media"
      unoptimized
    />
  );
}
