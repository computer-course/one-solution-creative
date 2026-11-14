import Link from "next/link";
import { site } from "@/data/site";

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--navy-fixed)" />
      <circle cx="16" cy="16" r="7.5" fill="none" stroke="#fff" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="2.75" fill="var(--brand)" />
      <path d="M21.3 10.7 25 7" stroke="var(--brand)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${site.name} — home`}>
      <LogoMark />
      <span className="logo-text">
        One Solution <span>Creative</span>
      </span>
    </Link>
  );
}
