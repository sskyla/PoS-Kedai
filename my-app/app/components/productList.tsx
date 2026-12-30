"use client";

import { useProducts, type Product } from "@/lib/products";
import { Package, Trash2, X } from "lucide-react";
import { useState } from "react";

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProductList() {
  const { products, deleteProduct } = useProducts();
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirmDelete() {
    if (!pendingDelete) {
      return;
    }
    setDeleting(true);
    setError(null);
    try {
      const result = await deleteProduct(pendingDelete.id);
      if (result.error) {
        setError(result.error);
        return;
      }
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  }

  function closeDialog() {
    setError(null);
    setPendingDelete(null);
  }

  return (
    <section className="w-full rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Package className="size-5 text-stone-500" aria-hidden="true" />
        <h2 className="text-base font-semibold text-stone-900">
          Daftar Produk
        </h2>
        <span className="rounded-full bg-stone-900 px-2.5 py-1 text-xs font-semibold text-white">
          {products.length} produk
        </span>
      </div>

      {products.length === 0 ? (
        <p className="rounded-xl border border-dashed border-stone-300 px-4 py-8 text-center text-sm text-stone-500">
          Belum ada produk tersimpan.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex flex-col gap-3 rounded-xl border border-stone-200 bg-stone-50 p-3 sm:p-4"
            >
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-semibold text-stone-700 ring-1 ring-stone-200">
                  {product.name.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold break-words text-stone-900">
                    {product.name}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">
                    {product.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setPendingDelete(product);
                  }}
                  aria-label={`Hapus ${product.name}`}
                  className="flex size-9 shrink-0 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </div>
              <span className="text-sm font-bold text-stone-900">
                {formatRupiah(product.price)}
              </span>
            </li>
          ))}
        </ul>
      )}

      {pendingDelete ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-product-title"
        >
          <div className="max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="flex items-start justify-between border-b border-stone-200 px-5 py-4">
              <h2
                id="delete-product-title"
                className="text-base font-semibold text-stone-900"
              >
                Hapus Produk
              </h2>
              <button
                type="button"
                onClick={closeDialog}
                disabled={deleting}
                aria-label="Tutup"
                className="flex size-8 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-3 px-5 py-4">
              <p className="text-sm text-stone-600">
                Yakin ingin menghapus{" "}
                <span className="font-semibold text-stone-900">
                  {pendingDelete.name}
                </span>
                ? Produk tidak akan tampil lagi di halaman kasir.
              </p>
              {error ? (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                >
                  {error}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2 border-t border-stone-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={closeDialog}
                disabled={deleting}
                className="min-h-10 w-full rounded-lg border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleting}
                className="min-h-10 w-full rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {deleting ? "Menghapus..." : "Hapus"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
