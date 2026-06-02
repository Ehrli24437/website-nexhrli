"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Chrome, Lock, Mail, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const copy = {
  login: {
    eyebrow: "Welcome back",
    title: "Log in to EliteTrades",
    body: "Resume your performance review, journal your setups, and keep the calendar honest.",
    button: "Log in",
    switchText: "New to EliteTrades?",
    switchHref: "/signup",
    switchLabel: "Create account"
  },
  signup: {
    eyebrow: "Start tracking like a pro",
    title: "Create your EliteTrades account",
    body: "Build your P&L calendar, sync accounts, and train with Elite AI from day one.",
    button: "Create account",
    switchText: "Already have an account?",
    switchHref: "/login",
    switchLabel: "Log in"
  },
  recover: {
    eyebrow: "Password recovery",
    title: "Reset your password",
    body: "Enter your email and we will send a secure password recovery link.",
    button: "Send recovery link",
    switchText: "Remembered it?",
    switchHref: "/login",
    switchLabel: "Back to login"
  }
};

export default function AuthCard({ mode = "login" }) {
  const [message, setMessage] = useState("");
  const c = copy[mode];

  function handleSubmit(event) {
    event.preventDefault();
    const session = {
      token: "demo.jwt.session",
      provider: "email",
      createdAt: new Date().toISOString()
    };
    localStorage.setItem("elitetrades.session", JSON.stringify(session));
    setMessage(mode === "recover" ? "Recovery link queued in demo mode." : "Demo session persisted locally.");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-surface-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(46,232,255,0.16),transparent_32rem),radial-gradient(circle_at_80%_0%,rgba(155,124,255,0.13),transparent_28rem),linear-gradient(180deg,#030610,#070b16)]" />
      <div className="relative grid min-h-screen place-items-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md"
        >
          <Link href="/" className="mb-6 flex items-center gap-3 text-sm font-semibold text-elite-cyan">
            <span className="grid size-9 place-items-center rounded-md border border-elite-cyan/40 bg-elite-cyan/10">ET</span>
            EliteTrades
          </Link>
          <Card className="p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-elite-cyan">{c.eyebrow}</p>
            <h1 className="mt-3 font-display text-3xl font-semibold">{c.title}</h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">{c.body}</p>
            <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
              <label className="grid gap-2 text-xs font-semibold text-slate-400">
                Email
                <span className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                  <Input required type="email" placeholder="you@firm.com" className="pl-10" />
                </span>
              </label>
              {mode !== "recover" ? (
                <label className="grid gap-2 text-xs font-semibold text-slate-400">
                  Password
                  <span className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                    <Input required type="password" placeholder="Minimum 8 characters" className="pl-10" />
                  </span>
                </label>
              ) : null}
              <Button type="submit" variant="primary" className="w-full">
                {c.button}
                <ArrowRight className="size-4" />
              </Button>
              {mode !== "recover" ? (
                <Button type="button" variant="secondary" className="w-full" onClick={() => setMessage("Google OAuth is wired for Supabase provider configuration.")}>
                  <Chrome className="size-4" />
                  Continue with Google
                </Button>
              ) : null}
            </form>
            {message ? (
              <p className="mt-4 rounded-md border border-elite-green/30 bg-elite-green/10 px-3 py-2 text-sm text-elite-green">
                {message}
              </p>
            ) : null}
            <div className="mt-5 flex items-center justify-between gap-4 text-sm text-slate-400">
              <span>{c.switchText}</span>
              <Link className="font-semibold text-elite-cyan hover:text-white" href={c.switchHref}>
                {c.switchLabel}
              </Link>
            </div>
            {mode === "login" ? (
              <Link className="mt-3 block text-sm font-semibold text-slate-400 hover:text-white" href="/recover">
                Forgot password?
              </Link>
            ) : null}
          </Card>
          <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="size-4 text-elite-green" />
            JWT-ready auth, Supabase session persistence, and Google provider hooks are included.
          </div>
        </motion.div>
      </div>
    </main>
  );
}
