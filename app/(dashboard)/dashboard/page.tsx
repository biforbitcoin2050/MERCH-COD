import DashboardCards from "@/components/DashboardCards";
import { supabase } from "@/lib/supabase";

export default async function DashboardPage() {
  const [ordersRes, adRes] = await Promise.all([
    supabase
      .from("orders")
      .select("*, products(id,name,production_cost)")
      .order("date", { ascending: false }),
    supabase.from("ad_spend").select("*, products(id,name,production_cost)").order("period_start", { ascending: false })
  ]);

  return (
    <section>
      <div className="page-header">
        <h2>Dashboard</h2>
      </div>
      <DashboardCards orders={ordersRes.data ?? []} adSpend={adRes.data ?? []} />
    </section>
  );
}
