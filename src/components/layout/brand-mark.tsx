import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Official Nona Rangkai landscape logo (public/brand). Used as a mask so the logo takes the current
 * text colour: white on the green header and footer.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Nona Rangkai, home"
      className={cn("inline-flex min-h-11 items-center text-primary", className)}
    >
      <span
        aria-hidden="true"
        className="block aspect-[1600/148] w-[clamp(7.5rem,15vw,13rem)] bg-current [mask:url(/brand/nona-rangkai-wordmark.png)_center/contain_no-repeat]"
      />
    </Link>
  );
}
