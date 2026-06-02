import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  if (supabase) {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/`
      }
    });
    if (!error) return NextResponse.redirect(data.url);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({
    source: "mock",
    message: "Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable Google OAuth."
  });
}
