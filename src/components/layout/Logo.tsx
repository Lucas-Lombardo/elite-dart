import Link from "next/link";
import Image from "next/image";

export function Logo({ size = "default" }: { size?: "default" | "large" }) {
  const dimensions = size === "large" ? { w: 180, h: 90 } : { w: 120, h: 60 };

  return (
    <Link href="/" className="shrink-0 block">
      <Image
        src="/logo.jpg"
        alt="EliteDarts"
        width={dimensions.w}
        height={dimensions.h}
        className="h-10 w-auto object-contain"
        style={size === "large" ? { height: "5rem", width: "auto" } : undefined}
        priority
      />
    </Link>
  );
}
