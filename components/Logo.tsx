import Link from "next/link";
import { BRAND } from "@/lib/nav";

type LogoProps = {
  /** Use the reversed (light) lockup for dark backgrounds. */
  white?: boolean;
  /** Render as a link to home. Defaults to true. */
  asLink?: boolean;
  /** Rendered height in px. */
  height?: number;
};

export default function Logo({ white = false, asLink = true, height = 50 }: LogoProps) {
  const src = white ? "/logo-reversed.png" : "/logo.png";

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={BRAND}
      style={{ height, width: "auto", display: "block" }}
    />
  );

  if (!asLink) {
    return (
      <span aria-label={BRAND} style={{ display: "inline-flex", alignItems: "center" }}>
        {img}
      </span>
    );
  }

  return (
    <Link
      href="/"
      aria-label={BRAND}
      style={{ display: "inline-flex", alignItems: "center" }}
    >
      {img}
    </Link>
  );
}
