import Link from "next/link";
import { cn } from "@/lib/utils";

/** Text wordmark. TODO (owner): swap for the official logo file once provided. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Nona Rangkai, ke beranda"
      className={cn("inline-flex min-h-11 items-center font-display text-[1.7rem] leading-none font-medium tracking-tight group-data-[overlay=true]:text-white", className)}
    >
      Nona <em className="ml-1.5 font-medium text-primary italic group-data-[overlay=true]:text-white">Rangkai</em>
    </Link>
  );
}
