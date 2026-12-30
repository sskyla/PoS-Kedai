import { connection } from "next/server";
import TransactionHistory from "@/app/components/transactionHistory";
import { createClient } from "@/lib/supabase/server";
import {
  mapTransactionRow,
  type Transaction,
  type TransactionRow,
} from "@/lib/transactions";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function RiwayatPage() {
  await connection();

  let transactions: Transaction[] = [];
  let error: string | null = null;

  try {
    const supabase = await createClient();
    const { data, error: queryError } = await supabase
      .from("transactions")
      .select(
        "id, code, customer, order_type, payment_method, subtotal, discount, total, cash, change, created_at, transaction_items(id, product_name, unit_price, quantity, line_total)",
      )
      .order("created_at", { ascending: false })
      .limit(200);

    if (queryError) {
      console.error("Gagal memuat riwayat transaksi:", queryError.message);
      error = "Gagal memuat riwayat transaksi";
    } else {
      transactions = ((data ?? []) as TransactionRow[]).map(mapTransactionRow);
    }
  } catch (err) {
    if (
      typeof err === "object" &&
      err !== null &&
      "digest" in err &&
      (err as { digest?: string }).digest === "HANGING_PROMISE_REJECTION"
    ) {
      throw err;
    }
    console.error("Gagal memuat riwayat transaksi:", err);
    error = "Gagal memuat riwayat transaksi";
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <div>
        <Link
                  href="/dashboard"
                  className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Kembali
                </Link>
        <h1 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
          Riwayat Transaksi
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          Semua transaksi yang sudah tersimpan.
        </p>
      </div>
      <TransactionHistory transactions={transactions} error={error} />
    </div>
  );
}
