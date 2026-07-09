import Link from "next/link";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { profile } from "@/data/profile";

const NAVIGATE = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
];

/** Quiet two-column footer: Navigate + Connect + colophon. */
export function Footer() {
  return (
    <footer className="border-line border-t">
      <div className="mx-auto w-full max-w-[640px] px-5 py-10">
        <div className="flex flex-wrap justify-between gap-8">
          <div>
            <p className="text-fg3 mb-3 font-mono text-[11px] tracking-wider uppercase">
              Navigate
            </p>
            <ul className="space-y-1.5">
              {NAVIGATE.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-fg2 hover:text-fg text-[13px] transition-colors"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-fg3 mb-3 font-mono text-[11px] tracking-wider uppercase">
              Connect
            </p>
            <ul className="space-y-1.5">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg2 hover:text-fg text-[13px] transition-colors"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-line text-fg3 mt-10 flex items-center justify-between border-t pt-5 font-mono text-[11px]">
          <span className="flex items-center gap-1.5">
            <PixelIcon name="heart" size={10} color="var(--color-coral)" />
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>↑↑↓↓←→←→BA</span>
        </div>
      </div>
    </footer>
  );
}
