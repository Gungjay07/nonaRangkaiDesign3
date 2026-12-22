"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-page py-28 lg:py-40">
      <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)]">
        This page <em>failed to load.</em>
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted-foreground">
        Something went wrong on our side. Try reloading, or come back in a moment.
      </p>
      <Button size="lg" onClick={reset} className="mt-8">
        Try again
      </Button>
    </div>
  );
}
