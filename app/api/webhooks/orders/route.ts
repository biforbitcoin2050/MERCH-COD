import { NextResponse } from "next/server";
import { ORDER_STATUSES } from "@/lib/types";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json();

  if (body.action === "create_order") {
    const { error } = await supabase.from("orders").insert({
      order_ref: body.order_ref,
      date: body.date,
      client_name: body.client_name,
      wilaya: body.wilaya,
      product_id: body.product_id,
      quantity: body.quantity,
      selling_price: body.selling_price,
      status: body.status ?? "pending",
      supplier_paid: body.supplier_paid ?? false
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true, type: "created" });
  }

  if (body.action === "update_order_status") {
    if (!ORDER_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    const { error } = await supabase
      .from("orders")
      .update({ status: body.status })
      .eq("order_ref", body.order_ref);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true, type: "updated" });
  }

  return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
}
