"use client";

import {
  ChevronRight,
  Package,
  ReceiptText,
  Search,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import ReceiptDialog from "@/app/components/receiptDialog";
import {
  formatDateTime,
  formatRupiah,
  type Transaction,
} from "@/lib/transactions";

function countItems(transaction: Transaction) {
  return transaction.lines.reduce((sum, line) => sum + line.quantity, 0);
}

export default function TransactionHistory({
  transactions,
  error,
}: {
  transactions: Transaction[];
  error?: string | null;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Transaction | null>(null);

  const filteredTransactions = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) {
      return transactions;
    }
    return transactions.filter(
      (transaction) =>
        transaction.code.toLowerCase().includes(keyword) ||
        transaction.customer.toLowerCase().includes(keyword) ||
        transaction.method.toLowerCase().includes(keyword) ||
        transaction.orderType.toLowerCase().includes(keyword),
    );
  }, [transactions, query]);

  const summary = useMemo(
    () =>
      transactions.reduce(
        (result, transaction) => ({
          count: result.count + 1,
          revenue: result.revenue + transaction.total,
          items: result.items + countItems(transaction),
        }),
        { count: 0, revenue: 0, items: 0 },
      ),
    [transactions],
  );

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {error ? (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-600">
            <ReceiptText className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs text-stone-500">Total transaksi</p>
            <p className="truncate text-lg font-bold text-stone-900">
              {summary.count}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <Wallet className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs text-stone-500">Total omzet</p>
            <p className="truncate text-lg font-bold text-stone-900">
              {formatRupiah(summary.revenue)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <Package className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs text-stone-500">Item terjual</p>
            <p className="truncate text-lg font-bold text-stone-900">
              {summary.items}
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-stone-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="text-base font-semibold text-stone-900">
              Daftar Transaksi
            </h2>
            <p className="mt-0.5 text-xs text-stone-500">
              {filteredTransactions.length} dari {transactions.length} transaksi
              terbaru
            </p>
          </div>
          <label className="relative block sm:w-64">
            <span className="sr-only">Cari transaksi</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari kode, pelanggan, metode..."
              className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pr-3 pl-9 text-base text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none sm:text-sm"
            />
          </label>
        </div>

        {transactions.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-4 py-14 text-center">
            <ReceiptText
              className="size-9 text-stone-300"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-stone-700">
              Belum ada transaksi
            </p>
            <p className="max-w-xs text-xs text-stone-500">
              Transaksi yang selesai dibayar di halaman kasir akan muncul di
              sini.
            </p>
          </div>
        ) : filteredTransactions.length === 0 ? (
          <p className="px-4 py-12 text-center text-sm text-stone-500">
            Transaksi tidak ditemukan
          </p>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-stone-50 text-xs font-medium tracking-wide text-stone-500 uppercase">
                  <tr>
                    <th className="px-5 py-3 font-medium">Kode</th>
                    <th className="px-3 py-3 font-medium">Waktu</th>
                    <th className="px-3 py-3 font-medium">Pelanggan</th>
                    <th className="px-3 py-3 font-medium">Pesanan</th>
                    <th className="px-3 py-3 font-medium">Metode</th>
                    <th className="px-3 py-3 text-right font-medium">Item</th>
                    <th className="px-3 py-3 text-right font-medium">Total</th>
                    <th className="px-5 py-3 text-right font-medium">
                      <span className="sr-only">Aksi</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      onClick={() => setSelected(transaction)}
                      className="cursor-pointer transition-colors hover:bg-stone-50"
                    >
                      <td className="px-5 py-3 font-medium whitespace-nowrap text-stone-900">
                        {transaction.code}
                      </td>
                      <td className="px-3 py-3 text-xs whitespace-nowrap text-stone-500">
                        {formatDateTime(transaction.createdAt)}
                      </td>
                      <td className="max-w-40 truncate px-3 py-3 text-stone-700">
                        {transaction.customer}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-stone-600">
                        {transaction.orderType}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-stone-600">
                        {transaction.method}
                      </td>
                      <td className="px-3 py-3 text-right text-stone-600">
                        {countItems(transaction)}
                      </td>
                      <td className="px-3 py-3 text-right font-semibold whitespace-nowrap text-stone-900">
                        {formatRupiah(transaction.total)}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setSelected(transaction);
                          }}
                          aria-label={`Lihat detail transaksi ${transaction.code}`}
                          className="inline-flex size-8 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
                        >
                          <ChevronRight
                            className="size-4"
                            aria-hidden="true"
                          />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="divide-y divide-stone-100 md:hidden">
              {filteredTransactions.map((transaction) => (
                <li key={transaction.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(transaction)}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-stone-400"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-600">
                      <ReceiptText className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold text-stone-900">
                          {transaction.customer}
                        </span>
                        <span className="shrink-0 text-sm font-bold text-stone-900">
                          {formatRupiah(transaction.total)}
                        </span>
                      </span>
                      <span className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-stone-500">
                        <span className="truncate">
                          {transaction.code} · {transaction.method}
                        </span>
                        <span className="shrink-0">
                          {formatDateTime(transaction.createdAt)}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs text-stone-400">
                        {transaction.orderType} · {countItems(transaction)} item
                      </span>
                    </span>
                    <ChevronRight
                      className="size-4 shrink-0 text-stone-300"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {selected ? (
        <ReceiptDialog
          transaction={selected}
          onClose={() => setSelected(null)}
          closeLabel="Tutup"
        />
      ) : null}
    </div>
  );
}
