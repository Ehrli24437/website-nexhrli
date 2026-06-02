import { NextResponse } from "next/server";
import { trades } from "@/lib/trading-data";
import { supabase } from "@/lib/supabase";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const accountId = searchParams.get("accountId");

  if (supabase) {
    const query = supabase.from("trades").select("*").order("close_time", { ascending: false });
    if (accountId) query.eq("account_id", accountId);
    const { data, error } = await query;
    if (!error) return NextResponse.json({ source: "supabase", trades: data });
  }

  const filtered = accountId ? trades.filter((trade) => trade.accountId === accountId) : trades;
  return NextResponse.json({ source: "mock", trades: filtered });
}

export async function POST(request) {
  const body = await request.json();
  const required = ["symbol", "side", "entry", "exit", "openTime", "closeTime", "pnl"];
  const missing = required.filter((field) => body[field] === undefined || body[field] === "");
  if (missing.length) {
    return NextResponse.json({ error: "Missing required trade fields", missing }, { status: 400 });
  }

  if (supabase) {
    const { data, error } = await supabase.from("trades").insert({
      account_id: body.accountId,
      symbol: body.symbol,
      side: body.side,
      entry: body.entry,
      exit: body.exit,
      stop_loss: body.stopLoss,
      take_profit: body.takeProfit,
      lot_size: body.lotSize,
      fees: body.fees,
      open_time: body.openTime,
      close_time: body.closeTime,
      pnl: body.pnl,
      strategy: body.strategy,
      mood: body.mood,
      session: body.session,
      notes: body.notes
    }).select().single();
    if (!error) return NextResponse.json({ source: "supabase", trade: data }, { status: 201 });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ source: "mock", trade: { id: `T-${Date.now()}`, ...body } }, { status: 201 });
}
