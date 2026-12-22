import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page py-28 lg:py-40">
      <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)]">
        This page <em>was not found.</em>
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted-foreground">
        The address may be wrong, or the arrangement you are looking for is no longer listed.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/catalog" className={buttonVariants({ size: "lg" })}>
          Open the catalogue
        </Link>
        <Link href="/" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Back to home
        </Link>
      </div>
    </div>
  );
}
