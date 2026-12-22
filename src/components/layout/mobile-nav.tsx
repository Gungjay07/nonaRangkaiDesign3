"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { XIcon } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/data/site";
import { cn } from "@/lib/utils";

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Every destination lives in this drawer. Slides in from the right, under the menu icon; items arrive
 * one after another. The WhatsApp CTA is passed in so it stays a server-rendered component.
 */

export function MenuDrawer({ cta }: { cta: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="group/menu -mr-2 inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-sm">
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span className="absolute top-0 right-0 h-px w-5 bg-current transition-[width] duration-300 group-hover/menu:w-3" />
          <span className="absolute top-1.5 right-0 h-px w-5 bg-current" />
          <span className="absolute top-3 right-0 h-px w-3 bg-current transition-[width] duration-300 group-hover/menu:w-5" />
        </span>
        <span className="sr-only">Menu</span>
      </SheetTrigger>
      <SheetContent side="right" showCloseButton={false} className="gap-0 border-l-0 p-0 data-[side=right]:w-[min(25rem,100vw)] data-[side=right]:sm:max-w-none">
        <div className="flex h-16 items-center justify-end px-4 sm:px-8 lg:h-[4.5rem]">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="-mr-2 inline-flex min-h-11 items-center gap-2.5 px-2 text-sm hover:text-primary"
          >
            <XIcon aria-hidden="true" className="size-5 transition-transform duration-300 hover:rotate-90" />
            Close
          </button>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Nona Rangkai site navigation</SheetDescription>
        </div>
        <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-4 pt-4 pb-8 sm:px-8">
          <ul>
            {navItems.map((item, i) => {
              // Links with a query (a catalogue filter) never mark the page as current.
              const active = !item.href.includes("?") && isActive(pathname, item.href);
              return (
                <li key={item.href} className="menu-item-in" style={{ animationDelay: `${80 + i * 45}ms` }}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group/link flex min-h-12 items-center font-display text-[1.5rem] leading-tight transition-[color,opacity] hover:text-primary active:opacity-60",
                      active ? "text-primary" : "text-foreground",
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
        </nav>
        <div className="menu-item-in px-4 pb-8 sm:px-8" style={{ animationDelay: `${80 + navItems.length * 45}ms` }}>
          {cta}
        </div>
      </SheetContent>
    </Sheet>
  );
}
