"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, Search, User } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home",     href: "/",        icon: Home        },
  { label: "Products", href: "/products",icon: ShoppingBag },
  { label: "Search",   href: "/search",  icon: Search      },
  { label: "Account",  href: "/login", icon: User        },
];

function getLocaleFromPathname(pathname: string | null) {
  if (!pathname) return null;
  const seg = pathname.split("/")[1];
  return seg === "en" || seg === "kh" ? seg : null;
}

function withLocaleFromPathname(pathname: string | null, href: string) {
  if (!href.startsWith("/")) return href;
  const locale = getLocaleFromPathname(pathname);
  if (!locale) return href;
  if (href === "/") return `/${locale}`;
  return `/${locale}${href}`;
}

export default function BottomNav() {
  const pathname = usePathname();
  const [tooltip, setTooltip] = useState<string | null>(null);

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50">
      {/* Mobile: full-width bar */}
      <div className="w-full border-t border-gray-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80 px-2 pb-[calc(env(safe-area-inset-bottom)+0.25rem)] pt-2 shadow-[0_-12px_30px_rgba(0,0,0,0.08)] md:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-1">
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
            const hrefWithLocale = withLocaleFromPathname(pathname, href);
            const isActive = pathname === hrefWithLocale;

            return (
              <div key={href} className="relative flex flex-1 flex-col items-center">
                <Link
                  href={hrefWithLocale}
                  aria-label={label}
                  className={cn(
                    "w-full max-w-[96px] rounded-xl flex flex-col items-center justify-center gap-1 py-2 transition-all duration-200",
                    isActive
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={isActive ? 2 : 1.5} />
                  <span
                    className={cn(
                      "text-[11px] font-medium leading-none",
                      isActive ? "text-gray-900" : "text-gray-600"
                    )}
                  >
                    {label}
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop: floating pill */}
      <div className="hidden md:block">
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <div className="flex items-center gap-1 bg-white/80 backdrop-blur-md rounded-2xl border-2 shadow-xl border-gray-100 px-3 py-2">
            {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
              const hrefWithLocale = withLocaleFromPathname(pathname, href);
              const isActive = pathname === hrefWithLocale;

              return (
                <div key={href} className="relative flex flex-col items-center">
                  {tooltip === label && (
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 pointer-events-none">
                      <div className="bg-black text-white text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap shadow-lg">
                        {label}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black" />
                      </div>
                    </div>
                  )}

                  <Link
                    href={hrefWithLocale}
                    onMouseEnter={() => setTooltip(label)}
                    onMouseLeave={() => setTooltip(null)}
                    onFocus={() => setTooltip(label)}
                    onBlur={() => setTooltip(null)}
                    aria-label={label}
                    className={cn(
                      "w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200",
                      isActive
                        ? "bg-gray-100 text-gray-900 shadow-inner"
                        : "text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    )}
                  >
                    <Icon className="w-5 h-5" strokeWidth={isActive ? 2 : 1.5} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
