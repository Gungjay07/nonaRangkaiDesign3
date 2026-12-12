import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page py-28 lg:py-40">
      <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)]">
        Halaman ini <em>tidak ditemukan.</em>
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted-foreground">
        Alamatnya mungkin salah, atau rangkaian yang dicari sudah tidak ditampilkan.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/katalog" className={buttonVariants({ size: "lg" })}>
          Buka katalog
        </Link>
        <Link href="/" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Kembali ke beranda
        </Link>
      </div>
    </div>
  );
}
