"use server";

import { createClient } from "@/lib/supabase/server";
import {
  mapTransactionRow,
  type OrderType,
  type PaymentMethod,
  type Transaction,
  type TransactionInput,
  type TransactionRow,
} from "@/lib/transactions";
import { revalidatePath } from "next/cache";

const orderTypes: OrderType[] = ["Dine In", "Take Away"];
const paymentMethods: PaymentMethod[] = ["Tunai", "QRIS", "Kartu"];

const transactionSelect =
  "id, code, customer, order_type, payment_method, subtotal, discount, total, cash, change, created_at, transaction_items(id, product_name, unit_price, quantity, line_total)";

export type SaveTransactionResult = {
  transaction?: Transaction;
  error?: string;
};

export async function saveTransaction(
  input: TransactionInput,
): Promise<SaveTransactionResult> {
  const orderType = input.orderType;
  const method = input.method;

  if (!orderTypes.includes(orderType)) {
    return { error: "Jenis pesanan tidak valid" };
  }
  if (!paymentMethods.includes(method)) {
    return { error: "Metode pembayaran tidak valid" };
  }

  const customer = String(input.customer ?? "").trim() || "Pelanggan Umum";
  if (customer.length > 80) {
    return { error: "Nama pelanggan maksimal 80 karakter" };
  }

  if (!Array.isArray(input.lines) || input.lines.length === 0) {
    return { error: "Keranjang masih kosong" };
  }

  const items: { name: string; price: number; quantity: number }[] = [];
  for (const line of input.lines) {
    const name = String(line.name ?? "").trim();
    const price = Number(line.price);
    const quantity = Number(line.quantity);

    if (!name || name.length > 80) {
      return { error: "Nama produk tidak valid" };
    }
    if (!Number.isFinite(price) || !Number.isInteger(price) || price < 0) {
      return { error: "Harga produk tidak valid" };
    }
    if (
      !Number.isFinite(quantity) ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 9999
    ) {
      return { error: "Jumlah produk tidak valid" };
    }

    items.push({ name, price, quantity });
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const requestedDiscount = Math.floor(Number(input.discount) || 0);
  const discount = Math.min(Math.max(0, requestedDiscount), subtotal);
  const total = subtotal - discount;

  let cash: number;
  if (method === "Tunai") {
    cash = Number(input.cash);
    if (!Number.isFinite(cash) || !Number.isInteger(cash) || cash < total) {
      return { error: "Uang diterima kurang dari total tagihan" };
    }
  } else {
    cash = total;
  }
  const change = method === "Tunai" ? cash - total : 0;

  const code = `TRX-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomUUID()
    .slice(0, 4)
    .toUpperCase()}`;

  try {
    const supabase = await createClient();
    const { data: transactionId, error: rpcError } = await supabase.rpc(
      "create_transaction",
      {
        p_code: code,
        p_customer: customer,
        p_order_type: orderType,
        p_payment_method: method,
        p_subtotal: subtotal,
        p_discount: discount,
        p_total: total,
        p_cash: cash,
        p_change: change,
        p_items: items.map((item) => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          line_total: item.price * item.quantity,
        })),
      },
    );

    if (rpcError || typeof transactionId !== "string") {
      console.error(
        "Gagal menyimpan transaksi:",
        rpcError?.code,
        rpcError?.message,
        rpcError?.details,
        rpcError?.hint,
      );
      if (rpcError?.code === "PGRST202") {
        return {
          error:
            "Fungsi database transaksi belum ada. Jalankan migration RPC transaksi di Supabase.",
        };
      }
      return { error: "Gagal menyimpan transaksi ke database" };
    }

    const { data, error } = await supabase
      .from("transactions")
      .select(transactionSelect)
      .eq("id", transactionId)
      .single();

    if (error || !data) {
      console.error("Gagal memuat transaksi tersimpan:", error?.message);
      return {
        transaction: {
          id: transactionId,
          code,
          customer,
          orderType,
          method,
          lines: items.map((item) => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
          subtotal,
          discount,
          total,
          cash,
          change,
          createdAt: new Date().toISOString(),
        },
      };
    }

    try {
      revalidatePath("/dashboard/riwayat");
    } catch (revalidateError) {
      console.error("Gagal revalidate riwayat:", revalidateError);
    }

    return { transaction: mapTransactionRow(data as TransactionRow) };
  } catch (error) {
    console.error("Gagal menyimpan transaksi:", error);
    return { error: "Gagal menyimpan transaksi ke database" };
  }
}
