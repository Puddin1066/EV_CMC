"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/timeline", label: "Timeline" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/companies", label: "Companies" },
  { href: "/clinical", label: "Clinical" },
  { href: "/regulatory", label: "Regulatory" },
  { href: "/evidence", label: "Evidence" },
  { href: "/experts", label: "Experts" },
  { href: "/validation", label: "Validation" },
  { href: "/decision-tool", label: "Decision tool" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 py-3">
        <Link href="/" className="mr-4 text-sm font-semibold text-slate-900">
          EV Diligence Atlas
        </Link>
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "rounded px-2 py-1 text-sm",
              pathname === link.href
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
