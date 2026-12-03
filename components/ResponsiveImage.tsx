import Image from "next/image";

type ResponsiveImageProps = {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  priority?: boolean;
};

export default function ResponsiveImage({
  name,
  alt,
  sizes,
  className,
  position = "center",
  priority = false,
}: ResponsiveImageProps) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={`/images/${name}-720.webp`} />
      <Image
        src={`/images/${name}-1400.webp`}
        alt={alt}
        fill
        sizes={sizes}
        className={className}
        style={{ objectFit: "cover", objectPosition: position }}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        unoptimized
      />
    </picture>
  );
}
