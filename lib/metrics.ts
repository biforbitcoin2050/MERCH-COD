import { AdSpend, Order } from "./types";

export function getOrderProfit(order: Order) {
  const productionCost = order.products?.production_cost ?? 0;
  return order.selling_price * order.quantity - productionCost * order.quantity;
}

export function computeMetrics(orders: Order[], adSpend: AdSpend[]) {
  const totalProfit = orders.reduce((sum, o) => sum + getOrderProfit(o), 0);
  const totalRevenue = orders.reduce((sum, o) => sum + o.selling_price * o.quantity, 0);
  const totalProductionCost = orders.reduce(
    (sum, o) => sum + (o.products?.production_cost ?? 0) * o.quantity,
    0
  );
  const adTotal = adSpend.reduce((sum, a) => sum + a.amount, 0);
  const supplierCredit = orders
    .filter((o) => !o.supplier_paid)
    .reduce((sum, o) => sum + (o.products?.production_cost ?? 0) * o.quantity, 0);

  const completed = orders.filter((o) => o.status === "completed").length;
  const failed = orders.filter((o) => o.status === "failed").length;
  const processing = orders.filter((o) => o.status === "processing").length;

  return {
    totalProfit,
    totalRevenue,
    totalProductionCost,
    netProfit: totalProfit - adTotal,
    supplierCredit,
    completed,
    failed,
    processing,
    deliveryRate: completed + failed ? completed / (completed + failed) : 0,
    confirmationRate: processing ? completed / processing : 0,
    adTotal
  };
}

export function money(amount: number) {
  return `${amount.toLocaleString("fr-DZ", { maximumFractionDigits: 2 })} DZD`;
}

export function pct(v: number) {
  return `${(v * 100).toFixed(1)}%`;
}
