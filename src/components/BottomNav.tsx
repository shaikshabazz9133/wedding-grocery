"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ListChecks, Plus } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { tr } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();
  const lang = useAppStore((s) => s.lang);

  const isHome = pathname === "/";
  const isLists = pathname === "/lists";

  return (
    <>
      {/* Floating Action Button */}
      <Link
        href="/create"
        className="no-print fixed bottom-24 right-5 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-white shadow-glow transition active:scale-95 md:bottom-8"
        aria-label={tr("newList", lang)}
      >
        <Plus className="h-8 w-8" strokeWidth={2.5} />
      </Link>

      {/* Bottom navigation (mobile) */}
      <nav className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-white/40 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-maroon-950/80 md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 items-center px-2 py-2">
          <NavItem href="/" active={isHome} icon={<Home className="h-5 w-5" />}>
            {tr("dashboard", lang)}
          </NavItem>
          <Link
            href="/create"
            className="flex flex-col items-center gap-0.5"
          >
            <span className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-maroon-600 to-maroon-800 text-white shadow-glow">
              <Plus className="h-7 w-7" strokeWidth={2.5} />
            </span>
            <span className="text-[11px] font-semibold text-maroon-700 dark:text-maroon-200">
              {tr("newList", lang)}
            </span>
          </Link>
          <NavItem
            href="/lists"
            active={isLists}
            icon={<ListChecks className="h-5 w-5" />}
          >
            {tr("lists", lang)}
          </NavItem>
        </div>
      </nav>
    </>
  );
}

function NavItem({
  href,
  active,
  icon,
  children,
}: {
  href: string;
  active: boolean;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-semibold transition",
        active
          ? "text-maroon-700 dark:text-gold-300"
          : "text-maroon-400 dark:text-maroon-400",
      )}
    >
      {icon}
      {children}
    </Link>
  );
}
