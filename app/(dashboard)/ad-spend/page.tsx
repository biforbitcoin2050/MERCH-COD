"use client";

import { FormEvent, useEffect, useState } from "react";
import { money } from "@/lib/metrics";
import { AdSpend, Product } from "@/lib/types";

export default function AdSpendPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [rows, setRows] = useState<AdSpend[]>([]);
  const [form, setForm] = useState({ product_id: "", amount: "", period_start: "", period_end: "" });

  async function load() {
    const [p, a] = await Promise.all([fetch("/api/products"), fetch("/api/ad-spend")]);
    setProducts(await p.json());
    setRows(await a.json());
  }

  useEffect(() => { void load(); }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/ad-spend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        product_id: Number(form.product_id),
        amount: Number(form.amount),
        period_start: form.period_start,
        period_end: form.period_end
      })
    });
    if (res.ok) {
      setForm({ product_id: "", amount: "", period_start: "", period_end: "" });
      await load();
    }
  }

  return (
    <section>
      <h2>Ad Spend (10-day entries)</h2>
      <form className="row" onSubmit={submit} style={{ marginBottom: 12 }}>
        <select required value={form.product_id} onChange={(e) => setForm({ ...form, product_id: e.target.value })}>
          <option value="">Product</option>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <input required type="number" placeholder="Amount (DZD)" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
        <input required type="date" value={form.period_start} onChange={(e) => setForm({ ...form, period_start: e.target.value })} />
        <input required type="date" value={form.period_end} onChange={(e) => setForm({ ...form, period_end: e.target.value })} />
        <button type="submit">Add Spend</button>
      </form>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Product</th><th>Amount</th><th>Period</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.products?.name}</td>
                <td>{money(r.amount)}</td>
                <td>{r.period_start} → {r.period_end}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
