"use server";

import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/products";

export type CreateProductResult = { product?: Product; error?: string };
export type DeleteProductResult = { error?: string };

export async function createProduct(input: {
  name: string;
  category: string;
  price: number;
}): Promise<CreateProductResult> {
  const name = String(input.name ?? "").trim();
  const category = String(input.category ?? "").trim();
  const price = Number(input.price);

  if (name.length < 2 || name.length > 80) {
    return { error: "Nama produk minimal 2 karakter dan maksimal 80 karakter" };
  }
  if (!category) {
    return { error: "Kategori wajib di isi" };
  }
  if (!Number.isFinite(price) || !Number.isInteger(price) || price < 0) {
    return { error: "Harga harus berupa bilangan bulat positif" };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .insert({ name, category, price })
      .select("id, name, category, price")
      .single();

    if (error) {
      console.error("Gagal menambah produk:", error.message);
      return { error: "Gagal menyimpan produk ke database" };
    }

    return { product: data as Product };
  } catch (error) {
    console.error("Gagal menambah produk:", error);
    return { error: "Gagal menyimpan produk ke database" };
  }
}

export async function deleteProduct(id: string): Promise<DeleteProductResult> {
  if (!id) {
    return { error: "ID produk tidak valid" };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .delete()
      .eq("id", id)
      .select("id");

    if (error) {
      console.error("Gagal menghapus produk:", error.message);
      return { error: "Gagal menghapus produk dari database" };
    }
    if (!data || data.length === 0) {
      return { error: "Produk tidak ditemukan" };
    }

    return {};
  } catch (error) {
    console.error("Gagal menghapus produk:", error);
    return { error: "Gagal menghapus produk dari database" };
  }
}
