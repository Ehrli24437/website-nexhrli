import { NextResponse } from "next/server";
import { accounts } from "@/lib/trading-data";
import { supabase } from "@/lib/supabase";

export async function GET() {
  if (supabase) {
    const { data, error } = await supabase.from("accounts").select("*").order("created_at", { ascending: false });
    if (!error) return NextResponse.json({ source: "supabase", accounts: data });
  }

  return NextResponse.json({ source: "mock", accounts });
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name || !body.broker) {
    return NextResponse.json({ error: "Account name and broker are required" }, { status: 400 });
  }

  if (supabase) {
    const { data, error } = await supabase.from("accounts").insert(body).select().single();
    if (!error) return NextResponse.json({ source: "supabase", account: data }, { status: 201 });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ source: "mock", account: { id: `acc-${Date.now()}`, ...body } }, { status: 201 });
}
