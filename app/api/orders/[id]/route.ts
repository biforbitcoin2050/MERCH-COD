import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { ORDER_STATUSES } from "@/lib/types";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();

  const updatePayload: Record<string, unknown> = {};
  if (typeof body.supplier_paid === "boolean") updatePayload.supplier_paid = body.supplier_paid;
  if (body.status && ORDER_STATUSES.includes(body.status)) updatePayload.status = body.status;

  const { error } = await supabase.from("orders").update(updatePayload).eq("id", Number(id));
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({ ok: true });
}
