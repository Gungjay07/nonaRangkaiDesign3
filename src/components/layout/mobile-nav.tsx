"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { XIcon } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/data/site";
import { useWishlist } from "@/lib/wishlist";
import { cn } from "@/lib/utils";

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Every destination lives in this drawer (LV-style header). Slides in from the left; items arrive
 * one after another. The WhatsApp CTA is passed in so it stays a server-rendered component.
 */
export function MenuDrawer({ cta }: { cta: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { items } = useWishlist();
  const secondary = [
    { href: "/wishlist", label: items.length ? `Wishlist (${items.length})` : "Wishlist" },
    { href: "/katalog?cari=1", label: "Cari rangkaian" },
    { href: "/kontak", label: "Hubungi kami" },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="group/menu -ml-2 inline-flex min-h-11 items-center gap-2.5 px-2 text-sm">
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span className="absolute top-0 left-0 h-px w-5 bg-current transition-[width] duration-300 group-hover/menu:w-3" />
          <span className="absolute top-1.5 left-0 h-px w-5 bg-current" />
          <span className="absolute top-3 left-0 h-px w-3 bg-current transition-[width] duration-300 group-hover/menu:w-5" />
        </span>
        <span className="max-[359px]:sr-only">Menu</span>
      </SheetTrigger>
      <SheetContent side="left" showCloseButton={false} className="gap-0 border-r-0 p-0 data-[side=left]:w-[min(25rem,100vw)] data-[side=left]:sm:max-w-none">
        <div className="flex h-16 items-center px-4 sm:px-8 lg:h-[4.5rem]">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="-ml-2 inline-flex min-h-11 items-center gap-2.5 px-2 text-sm hover:text-primary"
          >
            <XIcon aria-hidden="true" className="size-5 transition-transform duration-300 hover:rotate-90" />
            Tutup
          </button>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Navigasi situs Nona Rangkai</SheetDescription>
        </div>
        <nav aria-label="Navigasi utama" className="flex-1 overflow-y-auto px-4 pt-4 pb-8 sm:px-8">
          <ul>
            {navItems.map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="menu-item-in" style={{ animationDelay: `${80 + i * 45}ms` }}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group/link flex min-h-12 items-center font-display text-[1.65rem] leading-tight transition-colors hover:text-primary",
                      active ? "text-primary italic" : "text-foreground",
                    )}
                  >
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover/link:bg-[length:100%_1px]">
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-8 border-t pt-5">
            {secondary.map((item, i) => (
              <li key={item.href} className="menu-item-in" style={{ animationDelay: `${80 + (navItems.length + i) * 45}ms` }}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-item-in px-4 pb-8 sm:px-8" style={{ animationDelay: `${80 + (navItems.length + secondary.length) * 45}ms` }}>
          {cta}
        </div>
      </SheetContent>
    </Sheet>
  );
}
