import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request) {
  const body = await request.json();
  const { email, password, mode = "login" } = body;

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  if (supabase && mode === "signup") {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (!error) return NextResponse.json({ source: "supabase", user: data.user, session: data.session });
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (supabase && mode === "login") {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (!error) return NextResponse.json({ source: "supabase", user: data.user, session: data.session });
    return NextResponse.json({ error: error.message }, { status: 401 });
  }

  if (supabase && mode === "recover") {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (!error) return NextResponse.json({ source: "supabase", status: "recovery_sent" });
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({
    source: "mock",
    user: { id: "demo-user", email },
    token: "demo.jwt.token",
    mode
  });
}
