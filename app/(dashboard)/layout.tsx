import Sidebar from "@/components/Sidebar";
import { supabase } from "@/lib/supabase";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: products } = await supabase.from("products").select("id,name").order("id");

  return (
    <div className="layout">
      <Sidebar products={products ?? []} />
      <main className="content">{children}</main>
    </div>
  );
}
