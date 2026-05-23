"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { User, Menu, Languages } from "lucide-react";
import { cn } from "@/lib/utils";

type HeaderMessages = {
  announcement: string;
  shopNow: string;
  home: string;
  products: string;
  category: string;
  contactUs: string;
  myAccount: string;
  login: string;
  register: string;
  newHere: string;
  createAccount: string;
  navigationMenu: string;
  openMenu: string;
  language: string;
  langEn: string;
  langKh: string;
};

const categories = [
  {
    label: "Skincare",
    href: "/category/skincare",
    description: "Complete skincare routines & essentials",
  },
  {
    label: "Cleansers",
    href: "/category/cleansers",
    description: "Gentle, brightening face cleansers",
  },
  {
    label: "Moisturizers",
    href: "/category/moisturizers",
    description: "Hydrating formulas for all skin types",
  },
  {
    label: "Serums",
    href: "/category/serums",
    description: "Targeted treatment serums",
  },
  {
    label: "Sunscreen",
    href: "/category/sunscreen",
    description: "SPF protection for daily wear",
  },
];

// ─── shared style tokens ────────────────────────────────────────────────────
const NAV_LINK =
  "rounded-xl px-5 h-9 text-sm font-medium text-zinc-700 " +
  "hover:text-zinc-900 hover:bg-zinc-100 " +
  "focus:bg-zinc-100 focus:text-zinc-900 " +
  "transition-all duration-200";

const DROPDOWN_ITEM =
  "rounded-lg transition-colors duration-150 cursor-pointer";

const SHEET_LINK =
  "flex items-center px-4 py-2.5 rounded-xl text-sm font-medium " +
  "transition-all duration-200";
// ────────────────────────────────────────────────────────────────────────────

function withLocale(locale: string, href: string) {
  if (!href.startsWith("/")) return href;
  if (href === "/") return `/${locale}`;
  return `/${locale}${href}`;
}

export default function Header({
  locale,
  messages,
}: {
  locale: string;
  messages: HeaderMessages;
}) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  const pathnameWithoutLocale = (() => {
    const prefix = `/${locale}`;
    if (pathname === prefix) return "/";
    if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length) || "/";
    return pathname;
  })();

  const isHomeActive = pathnameWithoutLocale === "/";
  const isProductsActive =
    pathnameWithoutLocale === "/products" || pathnameWithoutLocale.startsWith("/products/");
  const isContactActive =
    pathnameWithoutLocale === "/contact" || pathnameWithoutLocale.startsWith("/contact/");
  const isCategoryActive = pathnameWithoutLocale.startsWith("/category");

  const ACTIVE_NAV = "bg-black text-white hover:bg-black hover:text-white focus:bg-black focus:text-white";

  const currentLanguageLabel = locale === "kh" ? messages.langKh : messages.langEn;

  function hrefForLocale(nextLocale: string) {
    const basePath = pathnameWithoutLocale === "/" ? "" : pathnameWithoutLocale;
    return `/${nextLocale}${basePath}`;
  }

  return (
    <>
      {/* ── Announcement bar ── */}
      <div className="w-full bg-black text-white text-xs text-center py-2 px-4 tracking-wide">
        {messages.announcement}{" "}
        <Link
          href={withLocale(locale, "/shop")}
          className="underline font-semibold hover:text-gray-300 transition-colors duration-200"
        >
          {messages.shopNow}
        </Link>
      </div>

      {/* ── Main header ── */}
      <header className="w-full border-b border-gray-100 bg-white sticky top-0 z-50 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">

          {/* Logo */}
          <Link href={withLocale(locale, "/")} className="flex-shrink-0 select-none">
            <span className="text-2xl font-black tracking-tight">
              <span className="font-light lowercase">we</span>
              <span className="font-bold uppercase tracking-wide">YOUNG</span>
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="gap-1">

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href={withLocale(locale, "/")}
                    className={cn(navigationMenuTriggerStyle(), NAV_LINK, isHomeActive && ACTIVE_NAV)}
                  >
                    {messages.home}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href={withLocale(locale, "/products")}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      NAV_LINK,
                      isProductsActive && ACTIVE_NAV
                    )}
                  >
                    {messages.products}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                {/* NavigationMenuTrigger gets rounded-xl + transition */}
                <NavigationMenuTrigger
                  className={cn(
                    NAV_LINK,
                    "data-[state=open]:bg-zinc-100",
                    isCategoryActive && ACTIVE_NAV
                  )}
                >
                  {messages.category}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[420px] grid-cols-2 gap-2 p-4">
                    {categories.map((cat) => (
                      <li key={cat.href}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={withLocale(locale, cat.href)}
                            className={cn(
                              "block select-none rounded-xl p-3",
                              "leading-none no-underline outline-none",
                              "transition-all duration-150",
                              "hover:bg-zinc-50 hover:text-zinc-900",
                              "focus:bg-zinc-50 focus:text-zinc-900 group",
                              pathnameWithoutLocale === cat.href && "bg-black text-white hover:bg-black hover:text-white"
                            )}
                          >
                            <div className="text-sm font-semibold text-zinc-900 mb-0.5">
                              {cat.label}
                            </div>
                            <p className="text-xs leading-snug text-zinc-500">
                              {cat.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href={withLocale(locale, "/contact")}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      NAV_LINK,
                      isContactActive && ACTIVE_NAV
                    )}
                  >
                    {messages.contactUs}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

            </NavigationMenuList>
          </NavigationMenu>

          {/* ── Right-side controls ── */}
          <div className="flex items-center gap-2">

            {/* Language switcher — rounded-xl, h-9 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "rounded-xl h-9 px-3 border-0",
                    "text-zinc-700 hover:bg-zinc-50",
                    "transition-all duration-200"
                  )}
                  aria-label={messages.language}
                >
                  <Languages className="w-4 h-4 mr-2 text-zinc-600" />
                  <span className="text-sm font-medium">{currentLanguageLabel}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-52 rounded-xl p-2 shadow-xl border border-zinc-100"
              >
                <DropdownMenuLabel className="text-xs font-semibold text-zinc-400 uppercase tracking-widest px-3 py-2">
                  {messages.language}
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="my-1" />
                <DropdownMenuItem asChild className={DROPDOWN_ITEM}>
                  <Link href={hrefForLocale("en")} className="w-full px-2 py-2">
                    {messages.langEn}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className={DROPDOWN_ITEM}>
                  <Link href={hrefForLocale("kh")} className="w-full px-2 py-2">
                    {messages.langKh}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User menu — rounded-full icon button, h-9 w-9 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className={cn(
                    "rounded-full w-9 h-9 border-0",
                    "text-zinc-600 hover:bg-zinc-50",
                    "transition-all duration-200"
                  )}
                  aria-label="User menu"
                >
                  <User className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-60 rounded-2xl p-2 shadow-xl border border-zinc-100"
              >
                <DropdownMenuLabel className="text-xs font-semibold text-zinc-400 uppercase tracking-widest px-3 py-2">
                  {messages.myAccount}
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="my-1" />

                <DropdownMenuItem asChild className="p-0 focus:bg-transparent">
                  <Link href={withLocale(locale, "/login")} className="w-full">
                    <Button
                      className={cn(
                        "w-full rounded-xl h-10 text-sm font-medium mt-1",
                        "bg-zinc-900 text-white hover:bg-zinc-700",
                        "transition-all duration-200"
                      )}
                    >
                      {messages.login}
                    </Button>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild className="p-0 focus:bg-transparent mt-1.5">
                  <Link href={withLocale(locale, "/register")} className="w-full">
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full rounded-xl h-10 text-sm font-medium",
                        "border-zinc-200 text-zinc-700 hover:bg-zinc-50",
                        "transition-all duration-200"
                      )}
                    >
                      {messages.register}
                    </Button>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="my-2" />
                <p className="text-xs text-zinc-400 text-center pb-1">
                  {messages.newHere}{" "}
                  <Link
                    href={withLocale(locale, "/register")}
                    className="text-zinc-900 font-semibold hover:underline transition-colors duration-200"
                  >
                    {messages.createAccount}
                  </Link>
                </p>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile menu — rounded-full icon button, h-9 w-9 */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className={cn(
                    "md:hidden rounded-full w-9 h-9 border-0",
                    "hover:bg-zinc-50",
                    "transition-all duration-200"
                  )}
                  aria-label={messages.openMenu}
                >
                  <Menu className="w-4 h-4 text-zinc-700" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-full max-w-full px-0 pt-0">
                <SheetTitle className="sr-only">{messages.navigationMenu}</SheetTitle>

                {/* Sheet header */}
                <div className="px-6 py-5 border-b border-zinc-100">
                  <span className="text-xl font-black tracking-tight">
                    <span className="font-light lowercase">we</span>
                    <span className="font-bold uppercase tracking-wide">YOUNG</span>
                  </span>
                </div>

                {/* Sheet nav links */}
                <nav className="px-4 py-4 space-y-1">
                  <Link
                    href={withLocale(locale, "/")}
                    onClick={() => setSheetOpen(false)}
                    className={cn(
                      SHEET_LINK,
                      isHomeActive
                        ? "bg-black text-white"
                        : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
                    )}
                  >
                    {messages.home}
                  </Link>

                  <Link
                    href={withLocale(locale, "/products")}
                    onClick={() => setSheetOpen(false)}
                    className={cn(
                      SHEET_LINK,
                      isProductsActive
                        ? "bg-black text-white"
                        : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
                    )}
                  >
                    {messages.products}
                  </Link>

                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="category" className="border-0">
                      <AccordionTrigger
                        className={cn(
                          SHEET_LINK,
                          "w-full justify-between",
                          isCategoryActive
                            ? "bg-black text-white hover:no-underline"
                            : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 hover:no-underline"
                        )}
                      >
                        {messages.category}
                      </AccordionTrigger>
                      <AccordionContent className="pb-0">
                        <div className="ml-4 border-l border-zinc-200 pl-3 space-y-1 mt-1">
                          {categories.map((cat) => (
                            <Link
                              key={cat.href}
                              href={withLocale(locale, cat.href)}
                              onClick={() => setSheetOpen(false)}
                              className={cn(
                                "block py-2 px-2 text-sm text-zinc-600 rounded-lg",
                                pathnameWithoutLocale === cat.href
                                  ? "bg-black text-white"
                                  : "hover:text-zinc-900 hover:bg-zinc-100",
                                "transition-all duration-150"
                              )}
                            >
                              {cat.label}
                            </Link>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <Link
                    href={withLocale(locale, "/contact")}
                    onClick={() => setSheetOpen(false)}
                    className={cn(
                      SHEET_LINK,
                      isContactActive
                        ? "bg-black text-white"
                        : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
                    )}
                  >
                    {messages.contactUs}
                  </Link>
                </nav>

                <Separator className="mx-4" />

                {/* Sheet auth buttons — rounded-xl, h-10, consistent */}
                <div className="px-4 pt-4 space-y-2">
                  <Button
                    asChild
                    className={cn(
                      "w-full rounded-xl h-10 text-sm",
                      "bg-zinc-900 hover:bg-zinc-700",
                      "transition-all duration-200"
                    )}
                  >
                    <Link href={withLocale(locale, "/login")} onClick={() => setSheetOpen(false)}>
                      {messages.login}
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className={cn(
                      "w-full rounded-xl h-10 text-sm",
                      "border-zinc-200 text-zinc-700 hover:bg-zinc-50",
                      "transition-all duration-200"
                    )}
                  >
                    <Link href={withLocale(locale, "/register")} onClick={() => setSheetOpen(false)}>
                      {messages.register}
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

          </div>
        </div>
      </header>
    </>
  );
}
