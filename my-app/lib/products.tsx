"use client";

import {
  createProduct as createProductAction,
  deleteProduct as deleteProductAction,
} from "@/app/components/productActions";
import {
  createContext,
  ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
};

export type ProductInput = Omit<Product, "id">;
export type ProductActionResult = { error?: string };

type ProductsContextValue = {
  products: Product[];
  categories: string[];
  addProduct: (product: ProductInput) => Promise<ProductActionResult>;
  deleteProduct: (id: string) => Promise<ProductActionResult>;
};

const ProductsContext = createContext<ProductsContextValue | null>(null);

export function ProductsProvider({
  initialProducts,
  children,
}: {
  initialProducts: Product[];
  children: ReactNode;
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))),
    [products],
  );

  async function addProduct(input: ProductInput): Promise<ProductActionResult> {
    const result = await createProductAction(input);
    if (result.error || !result.product) {
      return { error: result.error ?? "Gagal menyimpan produk" };
    }
    setProducts((current) => [...current, result.product as Product]);
    return {};
  }

  async function deleteProduct(id: string): Promise<ProductActionResult> {
    const result = await deleteProductAction(id);
    if (result.error) {
      return { error: result.error };
    }
    setProducts((current) =>
      current.filter((product) => product.id !== id),
    );
    return {};
  }

  const value = useMemo(
    () => ({ products, categories, addProduct, deleteProduct }),
    [products, categories],
  );

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts harus dipakai di dalam ProductsProvider");
  }
  return context;
}
