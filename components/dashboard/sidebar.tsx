"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Overview", icon: "📊" },
  { href: "/dashboard/team", label: "Team Tree", icon: "🌐" },
  { href: "/dashboard/products", label: "Products", icon: "🛍️" },
  { href: "/dashboard/reports", label: "Reports", icon: "📈" },
  { href: "/dashboard/payouts", label: "Payouts", icon: "💸" },
  { href: "/dashboard/settings", label: "Settings", icon: "⚙️" }
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 transform border-r border-white/10 bg-slate-950/95 px-6 py-8 transition-transform backdrop-blur-lg lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-xl">
              NW
            </span>
            NetWeave Pro
          </Link>
          <button className="text-2xl lg:hidden" onClick={onClose} aria-label="Close menu">
            ×
          </button>
        </div>
        <nav className="mt-12 space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                  isActive
                    ? "bg-brand-500/20 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                )}
              >
                <span className="text-lg">{link.icon}</span>
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      {open ? (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      ) : null}
    </>
  );
}
