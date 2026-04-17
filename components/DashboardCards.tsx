import { computeMetrics, money, pct } from "@/lib/metrics";
import { AdSpend, Order } from "@/lib/types";

export default function DashboardCards({ orders, adSpend }: { orders: Order[]; adSpend: AdSpend[] }) {
  const m = computeMetrics(orders, adSpend);

  const cards = [
    ["Ad Spend", money(m.adTotal)],
    ["Production Cost", money(m.totalProductionCost)],
    ["Revenue", money(m.totalRevenue)],
    ["Total Profit", money(m.totalProfit)],
    ["Net Profit", money(m.netProfit)],
    ["Supplier Credit", money(m.supplierCredit)],
    ["Completed Orders", String(m.completed)],
    ["Orders by Status", `P:${orders.filter((o) => o.status === "pending").length} / PR:${m.processing} / C:${orders.filter((o) => o.status === "cancelled").length} / E:${orders.filter((o) => o.status === "expired").length}`],
    ["Delivery Rate", pct(m.deliveryRate)],
    ["Confirmation Rate", pct(m.confirmationRate)]
  ];

  return (
    <div className="card-grid">
      {cards.map(([label, value]) => (
        <div key={label} className="card">
          <div className="label">{label}</div>
          <div className="value">{value}</div>
        </div>
      ))}
    </div>
  );
}
