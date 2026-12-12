"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { navItems } from "@/data/site";
import { cn } from "@/lib/utils";
import { isActive } from "./desktop-nav";

/** The WhatsApp CTA is passed in as a node so it stays a server-rendered component. */
export function MobileNav({ cta }: { cta: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={cn(buttonVariants({ variant: "outline", size: "default" }), "lg:hidden group-data-[overlay=true]:border-transparent group-data-[overlay=true]:bg-transparent group-data-[overlay=true]:text-white group-data-[overlay=true]:hover:bg-white/15")}
      >
        <MenuIcon aria-hidden="true" />
        Menu
      </SheetTrigger>
      <SheetContent side="right" className="w-[min(22rem,88vw)] gap-0 p-0">
        <div className="border-b px-6 py-5">
          <SheetTitle className="font-display text-2xl font-medium">Nona Rangkai</SheetTitle>
          <SheetDescription className="sr-only">Navigasi situs</SheetDescription>
        </div>
        <nav aria-label="Navigasi seluler" className="flex-1 overflow-y-auto px-3 py-3">
          <ul>
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center rounded-md px-3 font-display text-2xl transition-colors hover:bg-secondary",
                      active ? "text-primary italic" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t p-6">{cta}</div>
      </SheetContent>
    </Sheet>
  );
}
