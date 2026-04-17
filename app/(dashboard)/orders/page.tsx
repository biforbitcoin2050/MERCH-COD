import OrdersClient from "@/components/OrdersClient";
import { supabase } from "@/lib/supabase";

export default async function OrdersPage() {
  const [ordersRes, productsRes, adRes] = await Promise.all([
    supabase.from("orders").select("*, products(id,name,production_cost)").order("date", { ascending: false }),
    supabase.from("products").select("*").order("name"),
    supabase.from("ad_spend").select("*, products(id,name,production_cost)")
  ]);

  return (
    <OrdersClient
      initialOrders={ordersRes.data ?? []}
      products={productsRes.data ?? []}
      adSpend={adRes.data ?? []}
    />
  );
}
