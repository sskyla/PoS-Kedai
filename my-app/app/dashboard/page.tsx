import { Plus } from "lucide-react";
import Kasir from "./kasir";
import Link from "next/link"


export default function KasirPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">
            Transaksi Baru
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Pilih produk, lalu proses pembayaran.
          </p>
        </div>

        <Link href="/dashboard/addproduk"
        className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2">
          <Plus className="size-4" aria-hidden="true"/>Tambah Produk
        </Link>
      </div>
      <Kasir/>
    </div>  
  );
}
