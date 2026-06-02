import { NextResponse } from "next/server";
import { notifications } from "@/lib/trading-data";
import { supabase } from "@/lib/supabase";

export async function GET() {
  if (supabase) {
    const { data, error } = await supabase.from("notifications").select("*").order("created_at", { ascending: false });
    if (!error) return NextResponse.json({ source: "supabase", notifications: data });
  }

  return NextResponse.json({ source: "mock", notifications });
}

export async function POST(request) {
  const body = await request.json();
  if (!body.title || !body.type) {
    return NextResponse.json({ error: "Notification title and type are required" }, { status: 400 });
  }
  return NextResponse.json({ source: "mock", notification: { id: `n-${Date.now()}`, ...body, read: false } }, { status: 201 });
}
