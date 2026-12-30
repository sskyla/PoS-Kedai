export type OrderType = "Dine In" | "Take Away";
export type PaymentMethod = "Tunai" | "QRIS" | "Kartu";

export type TransactionItem = {
  id?: string;
  name: string;
  price: number;
  quantity: number;
};

export type Transaction = {
  id: string;
  code: string;
  customer: string;
  orderType: OrderType;
  method: PaymentMethod;
  lines: TransactionItem[];
  subtotal: number;
  discount: number;
  total: number;
  cash: number;
  change: number;
  createdAt: string;
};

export type TransactionInput = {
  customer: string;
  orderType: OrderType;
  method: PaymentMethod;
  lines: {
    name: string;
    price: number;
    quantity: number;
  }[];
  discount: number;
  cash: number;
};

export type TransactionItemRow = {
  id?: string;
  product_name: string;
  unit_price: number;
  quantity: number;
  line_total?: number;
};

export type TransactionRow = {
  id: string;
  code: string;
  customer: string;
  order_type: OrderType;
  payment_method: PaymentMethod;
  subtotal: number;
  discount: number;
  total: number;
  cash: number;
  change: number;
  created_at: string;
  transaction_items?: TransactionItemRow[];
};

export function mapTransactionRow(row: TransactionRow): Transaction {
  return {
    id: row.id,
    code: row.code,
    customer: row.customer,
    orderType: row.order_type,
    method: row.payment_method,
    subtotal: row.subtotal,
    discount: row.discount,
    total: row.total,
    cash: row.cash,
    change: row.change,
    createdAt: row.created_at,
    lines: (row.transaction_items ?? []).map((item) => ({
      id: item.id,
      name: item.product_name,
      price: item.unit_price,
      quantity: item.quantity,
    })),
  };
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}
