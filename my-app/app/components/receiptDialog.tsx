"use client";

import { CheckCircle2, Clock, Printer } from "lucide-react";
import {
  formatDateTime,
  formatRupiah,
  type Transaction,
} from "@/lib/transactions";

export default function ReceiptDialog({
  transaction,
  onClose,
  closeLabel = "Transaksi Baru",
}: {
  transaction: Transaction;
  onClose: () => void;
  closeLabel?: string;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-title"
    >
      <div className="max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex flex-col items-center gap-2 border-b border-dashed border-stone-200 px-5 py-5 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="size-7" aria-hidden="true" />
          </span>
          <h2
            id="receipt-title"
            className="text-base font-semibold text-stone-900"
          >
            Pembayaran Berhasil
          </h2>
          <p className="text-sm text-stone-500">
            {transaction.method} · {formatRupiah(transaction.total)}
          </p>
        </div>

        <div className="flex flex-col gap-2 px-5 py-4 text-sm">
          <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
            <span className="truncate">{transaction.code}</span>
            <span className="inline-flex shrink-0 items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" />
              {formatDateTime(transaction.createdAt)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 text-stone-600">
            <span className="truncate">{transaction.customer}</span>
            <span className="shrink-0">{transaction.orderType}</span>
          </div>

          <div className="mt-2 max-h-48 overflow-y-auto border-y border-dashed border-stone-200 py-2">
            <ul className="flex flex-col gap-1.5">
              {transaction.lines.map((line, index) => (
                <li
                  key={`${line.id ?? line.name}-${index}`}
                  className="flex items-start justify-between gap-2 text-stone-700"
                >
                  <span className="min-w-0">
                    <span className="block truncate">{line.name}</span>
                    <span className="block text-xs text-stone-500">
                      {line.quantity} x {formatRupiah(line.price)}
                    </span>
                  </span>
                  <span className="shrink-0">
                    {formatRupiah(line.price * line.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between text-stone-500">
            <span>Subtotal</span>
            <span>{formatRupiah(transaction.subtotal)}</span>
          </div>
          {transaction.discount > 0 ? (
            <div className="flex items-center justify-between text-emerald-600">
              <span>Diskon</span>
              <span>-{formatRupiah(transaction.discount)}</span>
            </div>
          ) : null}
          <div className="flex items-center justify-between font-semibold text-stone-900">
            <span>Total</span>
            <span>{formatRupiah(transaction.total)}</span>
          </div>
          <div className="flex items-center justify-between text-stone-500">
            <span>Dibayar</span>
            <span>{formatRupiah(transaction.cash)}</span>
          </div>
          <div className="flex items-center justify-between text-stone-500">
            <span>Kembalian</span>
            <span>{formatRupiah(transaction.change)}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-stone-200 px-5 py-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
          >
            <Printer className="size-4" aria-hidden="true" />
            Cetak
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 flex-1 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
