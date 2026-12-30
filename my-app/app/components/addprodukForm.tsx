"use client";

import { useProducts } from "@/lib/products";
import { Banknote, Package, Tag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const inputClassName =
  "w-full rounded-lg border border-stone-200 bg-stone-50 py-2.5 pr-3 pl-10 text-base text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none sm:text-sm";

const iconClassName =
  "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400";

export default function AddprodukForm() {
  const router = useRouter();
  const { categories, addProduct } = useProducts();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const numericPrice = Number(price);

    if (trimmedName.length < 2) {
      setError("Nama produk minimal 2 karakter");
      return;
    }
    if (!trimmedCategory) {
      setError("Kategori wajib di isi");
      return;
    }
    if (!price.trim() || !Number.isFinite(numericPrice) || numericPrice < 0) {
      setError("Harga harus berupa angka");
      return;
    }
    if (!Number.isInteger(numericPrice)) {
      setError("Harga harus bilangan bulat");
      return;
    }

    setSaving(true);
    try {
      const result = await addProduct({
        name: trimmedName,
        category: trimmedCategory,
        price: numericPrice,
      });
      if (result.error) {
        setError(result.error);
        return;
      }

      setName("");
      setCategory("");
      setPrice("");
      router.push("/dashboard");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
        Nama Produk
        <span className="relative">
          <Package className={iconClassName} aria-hidden="true" />
          <input
            type="text"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            minLength={2}
            maxLength={80}
            placeholder="Contoh: Es Kopi Susu"
            className={inputClassName}
          />
        </span>
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
        Kategori
        <span className="relative">
          <Tag className={iconClassName} aria-hidden="true" />
          <input
            type="text"
            name="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            list="product-categories"
            required
            placeholder="Pilih atau ketik kategori baru"
            className={inputClassName}
          />
          <datalist id="product-categories">
            {categories.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
        </span>
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
        Harga (Rp)
        <span className="relative">
          <Banknote className={iconClassName} aria-hidden="true" />
          <input
            type="number"
            name="price"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            required
            min={0}
            step={1}
            inputMode="numeric"
            placeholder="Contoh: 18000"
            className={inputClassName}
          />
        </span>
      </label>

      {error ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
        <Link
          href="/dashboard"
          className="inline-flex min-h-10 w-full items-center justify-center rounded-lg border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 sm:w-auto"
        >
          Batal
        </Link>
        <button
          type="submit"
          disabled={saving}
          className="min-h-10 w-full rounded-lg bg-stone-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {saving ? "Menyimpan..." : "Simpan Produk"}
        </button>
      </div>
    </form>
  );
}
