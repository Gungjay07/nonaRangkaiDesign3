"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-page py-28 lg:py-40">
      <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)]">
        Halaman gagal <em>dimuat.</em>
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted-foreground">
        Terjadi kesalahan di sisi kami. Coba muat ulang, atau kembali beberapa saat lagi.
      </p>
      <Button size="lg" onClick={reset} className="mt-8">
        Coba lagi
      </Button>
    </div>
  );
}
