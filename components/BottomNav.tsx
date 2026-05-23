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
  { label: "Account",  href: "/account", icon: User        },
];

export default function BottomNav() {
  const pathname = usePathname();
  const [tooltip, setTooltip] = useState<string | null>(null);

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 bg-white/80 backdrop-blur-md rounded-full shadow-xl border border-gray-100 px-3 py-2">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;

          return (
            <div key={href} className="relative flex flex-col items-center">
              {/* Tooltip */}
              {tooltip === label && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 pointer-events-none">
                  <div className="bg-black text-white text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap shadow-lg">
                    {label}
                    {/* Arrow */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black" />
                  </div>
                </div>
              )}

              <Link
                href={href}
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
    </nav>
  );
}