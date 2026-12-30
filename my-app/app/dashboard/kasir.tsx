"use client";

import {
  Banknote,
  CheckCircle2,
  Clock,
  CreditCard,
  Minus,
  Plus,
  Printer,
  QrCode,
  Search,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  User,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useProducts, type Product } from "@/lib/products";

export type { Product };

type PaymentMethod = "Tunai" | "QRIS" | "Kartu";
type OrderType = "Dine In" | "Take Away";

type ReceiptLine = { name: string; price: number; quantity: number };

type CartItem = { product: Product; quantity: number };

type Receipt = {
  id: string;
  customer: string;
  orderType: OrderType;
  method: PaymentMethod;
  lines: ReceiptLine[];
  subtotal: number;
  discount: number;
  total: number;
  cash: number;
  change: number;
  time: string;
};

const paymentMethods: {
  value: PaymentMethod;
  icon: typeof Banknote;
}[] = [
  { value: "Tunai", icon: Banknote },
  { value: "QRIS", icon: QrCode },
  { value: "Kartu", icon: CreditCard },
];

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Kasir() {
  const { products } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setcategory] = useState("Semua");
  const [selectedItems, setSelectedItems] = useState<CartItem[]>([]);
  const [orderType, setorderType] = useState<OrderType>("Dine In");
  const [customer, setCustomer] = useState("");
  const [discount, setDiscount] = useState(0)
  const [method, setMethod] = useState<PaymentMethod>("Tunai")
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [cashReceived, setCashReceived] = useState("")
  const [receipt, setReceipt] = useState<Receipt | null>(null)

  const cart = useMemo(
    () =>
      selectedItems.filter((item) =>
        products.some((product) => product.id === item.product.id),
      ),
    [selectedItems, products],
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const discountValue = Math.min(discount,subtotal);
  const total = subtotal - discountValue

  const addToCart = (product: Product) => {
    setSelectedItems((current) => {
      const exists = current.some((item) => item.product.id === product.id);
      if (exists) {
        return current.filter((item) => item.product.id !== product.id);
      }
      return [...current, { product, quantity: 1 }];
    });
  };

  function increaseQuantity(id: string) {
    setSelectedItems((current) =>
      current.map((item) =>
        item.product.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function decreaseQuantity(id: string) {
    setSelectedItems((current) =>
      current.flatMap((item) => {
        if (item.product.id !== id) {
          return [item];
        }
        if (item.quantity <= 1) {
          return [];
        }
        return [{ ...item, quantity: item.quantity - 1 }];
      }),
    );
  }

  function removeItem(id: string) {
    setSelectedItems((current) =>
      current.filter((item) => item.product.id !== id),
    );
  }

  const categories = useMemo(
    () => [
      "Semua",
      ...Array.from(new Set(products.map((product) => product.category))),
    ],
    [products],
  );

  const filteredProducts = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchCatergory =
        category === "Semua" || product.category === category;
      const matchKeyword =
        !keyword ||
        product.name.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword);
      return matchCatergory && matchKeyword;
    });
  }, [products, query, category]);

  function handleDiscount(value: string)  {
    const numeric = Math.max(0, Math.floor(Number(value) || 0));
    setDiscount(Math.min(numeric,subtotal));
  }

  function openPayment() {
    if (cart.length === 0) {
      return;
    }
    setMethod("Tunai");
    setCashReceived("");
    setPaymentOpen(true);
  }

  function confirmPayment() {
    const cash = Number(cashReceived) || 0;
    if (method === "Tunai" && cash < total) {
      return;
    }

    const now = new Date();
    setReceipt({
      id: `TRX-${String(now.getTime()).slice(-6)}`,
      customer: customer.trim() || "Pelanggan Umum",
      orderType,
      method,
      lines: cart.map(({ product, quantity }) => ({
        name: product.name,
        price: product.price,
        quantity,
      })),
      subtotal,
      discount: discountValue,
      total,
      cash: method === "Tunai" ? cash : total,
      change: method === "Tunai" ? cash - total : 0,
      time: now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });

    setPaymentOpen(false);
    setSelectedItems([]);
    setCustomer("");
    setDiscount(0);
    setCashReceived("");
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-4">
          <div className=" flex flex-col gap-3">
            <label className="relative block">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari produk..."
                autoFocus
                className="w-full rounded-xl border border-stone-200 bg-white py-3 pr-3 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline"
              />
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setcategory(item)}
                  aria-pressed={category === item}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 ${
                    category === item
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-200 bg-white text-stone-600 hover:bg-stone-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 2xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const cartItem = cart.find(
                (item) => item.product.id === product.id,
              );
              const inCart = Boolean(cartItem);
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => addToCart(product)}
                  aria-pressed={inCart}
                  className={`group relative flex flex-col items-start gap-3 rounded-xl border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-stone-400 ${
                    inCart
                      ? "border-stone-900"
                      : "border-stone-200 hover:border-stone-300"
                  }`}
                >
                  {cartItem ? (
                    <span className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-stone-900 text-xs font-semibold text-white">
                      {cartItem.quantity}
                    </span>
                  ) : null}

                  <span className=" flex size-10 items-center justify-center rounded-lg bg-stone-100 text-sm font-semibold text-stone-700 transition-colors group-hover:bg-stone-900 group-hover:text-white">
                    {product.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-sm font-semibold text-stone-900">
                      {product.name}
                    </p>
                    <p className=" text-xs text-stone-500">
                      {product.category}
                    </p>
                  </div>
                  <span className="mt-auto text-sm font-bold text-stone-900">
                    {formatRupiah(product.price)}
                  </span>
                </button>
              );
            })}
          </div>
          {filteredProducts.length === 0 ? (
            <p className="rounded-xl border border-dashed border-stone-300 bg-white px-4 py-10 text-center text-sm text-stone-500">
              Produk tidak ditemukan
            </p>
          ) : null}
        </div>

        <aside className="flex h-fit flex-col rounded-2xl border border-stone-200 bg-white shadow-sm xl:sticky xl:top-24">
          <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
            <div className="flex items-center gap-2">
              <ShoppingCart
                className="size-5 text-stone-500"
                aria-hidden="true"
              />
              <h2 className="text-base font-semibold text-stone-900">
                Pesanan
              </h2>
              <span className="rounded-full bg-stone-900 px-2.5 py-1 text-xs font-semibold text-white">
                {totalItems} item
              </span>
              {cart.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSelectedItems([])}
                  className=" text-xs font-medium text-stone-400 transition-colors hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
                >
                  Kosongkan
                </button>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-b border-stone-100 px-5 py-4">
            <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-500">
              Nama pelanggan (Opsional)
              <span className="relative block">
                <User
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={customer}
                  onChange={(event) => setCustomer(event.target.value)}
                  placeholder="Masukan nama"
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 py-2 pr-3 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none"
                />
              </span>
            </label>

            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { value: "Dine In", icon: UtensilsCrossed },
                  { value: "Take Away", icon: ShoppingBag },
                ] as const
              ).map(({ value, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setorderType(value)}
                  aria-pressed={orderType === value}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg border px-2 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 ${
                    orderType === value
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-200 text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  <Icon />
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[18rem] overflow-y-auto px-5 py-2">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-10 text-center">
                <ShoppingCart
                  className="size-8 text-stone-300"
                  aria-hidden="true"
                />
                <p className="text-sm text-stone-500">
                  Belum ada item. Pilih produk untuk mulai.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-stone-100">
                {cart.map((item) => (
                  <li
                    key={item.product.id}
                    className="flex items-start gap-3 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-stone-900">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-stone-500">
                        {formatRupiah(item.product.price)}
                      </p>
                      <div className="mt-2 flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.product.id)}
                          aria-label={`Kurangi ${item.product.name}`}
                          className="flex size-7 items-center justify-center rounded-md border border-stone-200 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
                        >
                          <Minus className="size-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-stone-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.product.id)}
                          aria-label={`Tambah ${item.product.name}`}
                          className="flex size-7 items-center justify-center rounded-md border border-stone-200 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-sm font-semibold text-stone-900">
                        {formatRupiah(
                          item.product.price * item.quantity,
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.product.id)}
                        aria-label={`Hapus ${item.product.name}`}
                        className="text-stone-400 transition-colors hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-col gap-3 border-t border-stone-200 px-5 py-4">
            <label className="flex items-center justify-between gap-3 text-sm text-stone-600">
              Diskon
              <input
                type="number"
                min={0}
                max={subtotal}
                value={discount || ""}
                onChange={(event) => handleDiscount(event.target.value)}
                placeholder="0"
                className="w-28 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-right text-sm text-stone-900 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-between text-sm text-stone-500">
              <span>Subtotal</span>
              <span className="font-medium text-stone-700">
                {formatRupiah(subtotal)}
              </span>
            </div>
            {discountValue > 0 ? (
              <div className="flex items-center justify-between text-sm text-emerald-600">
                <span>Diskon</span>
                <span>-{formatRupiah(discountValue)}</span>
              </div>
            ) : null}

            <div className="flex items-center justify-between border-t border-dashed border-stone-200 pt-3">
              <span className="text-sm font-medium text-stone-600">Total</span>
              <span className="text-2xl font-bold text-stone-900">
                {formatRupiah(total)}
              </span>
            </div>

            <button
              type="button"
              onClick={openPayment}
              disabled={cart.length === 0}
              className="w-full rounded-lg bg-stone-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Bayar {total > 0 ? formatRupiah(total) : ""}
            </button>
          </div>
        </aside>
      </div>

      {paymentOpen ? (
        <PaymentDialog
          total={total}
          method={method}
          onMethodChange={setMethod}
          cashReceived={cashReceived}
          onCashChange={setCashReceived}
          onClose={() => setPaymentOpen(false)}
          onConfirm={confirmPayment}
        />
      ) : null}

      {receipt ? (
        <ReceiptDialog receipt={receipt} onClose={() => setReceipt(null)} />
      ) : null}
    </>
  );
}

function PaymentDialog({
  total,
  method,
  onMethodChange,
  cashReceived,
  onCashChange,
  onClose,
  onConfirm,
}: {
  total: number;
  method: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
  cashReceived: string;
  onCashChange: (value: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const cash = Number(cashReceived) || 0;
  const change = cash - total;

  const suggestions = useMemo(() => {
    const values = [
      total,
      Math.ceil(total / 5000) * 5000,
      Math.ceil(total / 10000) * 10000,
      Math.ceil(total / 50000) * 50000,
      Math.ceil(total / 100000) * 100000,
    ];
    return Array.from(new Set(values))
      .filter((value) => value >= total)
      .sort((a, b) => a - b)
      .slice(0, 4);
  }, [total]);

  const canConfirm = method !== "Tunai" || cash >= total;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-stone-200 px-5 py-4">
          <div>
            <h2
              id="payment-title"
              className="text-base font-semibold text-stone-900"
            >
              Pembayaran
            </h2>
            <p className="text-sm text-stone-500">Total tagihan</p>
            <p className="mt-1 text-2xl font-bold text-stone-900">
              {formatRupiah(total)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="flex size-8 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-4 px-5 py-4">
          <div>
            <p className="mb-2 text-xs font-medium tracking-wide text-stone-500 uppercase">
              Metode pembayaran
            </p>
            <div className="grid grid-cols-3 gap-2">
              {paymentMethods.map(({ value, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => onMethodChange(value)}
                  aria-pressed={method === value}
                  className={`flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 ${
                    method === value
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-200 text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  {value}
                </button>
              ))}
            </div>
          </div>

          {method === "Tunai" ? (
            <div className="flex flex-col gap-3">
              <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-500">
                Uang diterima
                <input
                  type="number"
                  min={0}
                  value={cashReceived}
                  onChange={(event) => onCashChange(event.target.value)}
                  placeholder="0"
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-right text-lg font-semibold text-stone-900 focus:border-stone-400 focus:ring-2 focus:ring-stone-200 focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-2">
                {suggestions.map((value, index) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => onCashChange(String(value))}
                    className="rounded-lg border border-stone-200 px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
                  >
                    {index === 0 ? "Uang pas" : formatRupiah(value)}
                  </button>
                ))}
              </div>

              <div
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold ${
                  change >= 0
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                <span>{change >= 0 ? "Kembalian" : "Kekurangan"}</span>
                <span>{formatRupiah(Math.abs(change))}</span>
              </div>
            </div>
          ) : (
            <p className="rounded-lg bg-stone-50 px-3 py-3 text-sm text-stone-600">
              Konfirmasi pembayaran {method} sebesar{" "}
              <span className="font-semibold text-stone-900">
                {formatRupiah(total)}
              </span>
              .
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-stone-200 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={!canConfirm}
            className="rounded-lg bg-stone-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Konfirmasi Bayar
          </button>
        </div>
      </div>
    </div>
  );
}




function ReceiptDialog({
  receipt,
  onClose,
}: {
  receipt: Receipt;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-title"
    >
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-xl">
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
            {receipt.method} · {formatRupiah(receipt.total)}
          </p>
        </div>

        <div className="flex flex-col gap-2 px-5 py-4 text-sm">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span>{receipt.id}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" />
              {receipt.time}
            </span>
          </div>
          <div className="flex items-center justify-between text-stone-600">
            <span>{receipt.customer}</span>
            <span>{receipt.orderType}</span>
          </div>

          <div className="mt-2 max-h-48 overflow-y-auto border-y border-dashed border-stone-200 py-2">
            <ul className="flex flex-col gap-1.5">
              {receipt.lines.map((line, index) => (
                <li
                  key={`${line.name}-${index}`}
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
            <span>{formatRupiah(receipt.subtotal)}</span>
          </div>
          {receipt.discount > 0 ? (
            <div className="flex items-center justify-between text-emerald-600">
              <span>Diskon</span>
              <span>-{formatRupiah(receipt.discount)}</span>
            </div>
          ) : null}
          <div className="flex items-center justify-between font-semibold text-stone-900">
            <span>Total</span>
            <span>{formatRupiah(receipt.total)}</span>
          </div>
          <div className="flex items-center justify-between text-stone-500">
            <span>Dibayar</span>
            <span>{formatRupiah(receipt.cash)}</span>
          </div>
          <div className="flex items-center justify-between text-stone-500">
            <span>Kembalian</span>
            <span>{formatRupiah(receipt.change)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-stone-200 px-5 py-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
          >
            <Printer className="size-4" aria-hidden="true" />
            Cetak
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2"
          >
            Transaksi Baru
          </button>
        </div>
      </div>
    </div>
  );
}
