import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { money } from "@/lib/metrics";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const productId = Number(id);

  const [productRes, ordersRes] = await Promise.all([
    supabase.from("products").select("*").eq("id", productId).single(),
    supabase
      .from("orders")
      .select("id,order_ref,date,client_name,quantity,selling_price,status,supplier_paid,products(name,production_cost)")
      .eq("product_id", productId)
      .order("date", { ascending: false })
  ]);

  if (!productRes.data) return notFound();

  const product = productRes.data;

  return (
    <section>
      <h2>{product.name}</h2>
      <p>Production cost: {money(product.production_cost)}</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Order Ref</th><th>Date</th><th>Client</th><th>Qty</th><th>Selling Price</th><th>Status</th></tr></thead>
          <tbody>
            {(ordersRes.data ?? []).map((o) => (
              <tr key={o.id}>
                <td>{o.order_ref}</td>
                <td>{o.date}</td>
                <td>{o.client_name}</td>
                <td>{o.quantity}</td>
                <td>{money(o.selling_price)}</td>
                <td><span className={`status ${o.status}`}>{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
