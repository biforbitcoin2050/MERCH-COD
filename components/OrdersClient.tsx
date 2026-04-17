"use client";

import { useMemo, useState } from "react";
import { computeMetrics, getOrderProfit, money, pct } from "@/lib/metrics";
import { ORDER_STATUSES, Order, Product, AdSpend } from "@/lib/types";

export default function OrdersClient({
  initialOrders,
  products,
  adSpend
}: {
  initialOrders: Order[];
  products: Product[];
  adSpend: AdSpend[];
}) {
  const [orders, setOrders] = useState(initialOrders);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [productId, setProductId] = useState("");
  const [scanMode, setScanMode] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);

  const filtered = useMemo(
    () =>
      orders.filter((o) => {
        const matchesSearch =
          o.order_ref.toLowerCase().includes(query.toLowerCase()) ||
          o.client_name.toLowerCase().includes(query.toLowerCase());
        const matchesStatus = status ? o.status === status : true;
        const matchesProduct = productId ? String(o.product_id) === productId : true;
        return matchesSearch && matchesStatus && matchesProduct;
      }),
    [orders, query, status, productId]
  );

  const selectedOrders = selected.length ? filtered.filter((o) => selected.includes(o.id)) : filtered;
  const metrics = computeMetrics(selectedOrders, adSpend);

  async function toggleSupplierPaid(id: number, supplier_paid: boolean) {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ supplier_paid })
    });
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, supplier_paid } : o)));
    }
  }

  return (
    <section>
      <div className="page-header">
        <h2>All Orders</h2>
        <button onClick={() => setScanMode((v) => !v)}>{scanMode ? "Exit Scan Mode" : "Scan Mode"}</button>
      </div>

      <div className="row" style={{ marginBottom: 12 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search order_ref or client_name"
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select value={productId} onChange={(e) => setProductId(e.target.value)}>
          <option value="">All products</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="card-grid" style={{ marginBottom: 14 }}>
        <div className="card"><div className="label">Revenue</div><div className="value">{money(metrics.totalRevenue)}</div></div>
        <div className="card"><div className="label">Net Profit</div><div className="value">{money(metrics.netProfit)}</div></div>
        <div className="card"><div className="label">Delivery Rate</div><div className="value">{pct(metrics.deliveryRate)}</div></div>
        <div className="card"><div className="label">Confirmation Rate</div><div className="value">{pct(metrics.confirmationRate)}</div></div>
      </div>
      <p className="metric-note">Metrics above use {selected.length ? "selected orders in Scan Mode" : "filtered orders"}.</p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {scanMode ? <th>Select</th> : null}
              <th>Order Ref</th>
              <th>Date</th>
              <th>Client Name</th>
              <th>Wilaya</th>
              <th>Product Name</th>
              <th>Quantity</th>
              <th>Selling Price</th>
              <th>Cost</th>
              <th>Profit</th>
              <th>Status</th>
              <th>Supplier Paid</th>
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => {
              const cost = (o.products?.production_cost ?? 0) * o.quantity;
              const profit = getOrderProfit(o);
              const checked = selected.includes(o.id);

              return (
                <tr key={o.id}>
                  {scanMode ? (
                    <td>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          if (e.target.checked) setSelected((p) => [...p, o.id]);
                          else setSelected((p) => p.filter((id) => id !== o.id));
                        }}
                      />
                    </td>
                  ) : null}
                  <td>{o.order_ref}</td>
                  <td>{o.date}</td>
                  <td>{o.client_name}</td>
                  <td>{o.wilaya}</td>
                  <td>{o.products?.name ?? "-"}</td>
                  <td>{o.quantity}</td>
                  <td>{money(o.selling_price)}</td>
                  <td>{money(cost)}</td>
                  <td>{money(profit)}</td>
                  <td>
                    <span className={`status ${o.status}`}>{o.status}</span>
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={o.supplier_paid}
                      onChange={(e) => toggleSupplierPaid(o.id, e.target.checked)}
                    />
                  </td>
                  <td>
                    <a href={`/products/${o.product_id}`}>Edit</a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
