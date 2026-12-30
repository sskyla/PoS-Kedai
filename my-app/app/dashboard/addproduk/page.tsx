import AddprodukForm from "@/app/components/addprodukForm";
import ProductList from "@/app/components/productList";

export default function AddProdukPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 sm:gap-6">
      <div className="mx-auto w-full max-w-xl">
        <h1 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
          Tambah Produk
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          Lengkapi data produk baru untuk ditampilkan di kasir.
        </p>
      </div>

      <div className="mx-auto w-full max-w-xl rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
        <AddprodukForm />
      </div>

      <ProductList />
    </div>
  );
}
