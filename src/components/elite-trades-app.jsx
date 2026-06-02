"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Calculator,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock3,
  Download,
  Eye,
  Filter,
  Gauge,
  Heart,
  ImageDown,
  KeyRound,
  LayoutDashboard,
  LineChart as LineChartIcon,
  Lock,
  Menu,
  MessageCircle,
  Moon,
  Pencil,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Share2,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Trash2,
  TrendingDown,
  TrendingUp,
  Trophy,
  UploadCloud,
  User,
  Wallet,
  Wifi,
  WifiOff,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input, Select, Textarea } from "@/components/ui/input";
import {
  accounts,
  aggregateBy,
  aiInsights,
  buildDrawdownSeries,
  buildEquityCurve,
  calendarDays,
  dateKey,
  formatCurrency,
  formatPercent,
  getDailyStats,
  getMetrics,
  journalEntries,
  keyboardShortcuts,
  leaderboard,
  minutesBetween,
  monthlyOverview,
  notifications,
  riskReward,
  sessionPerformance,
  strategies,
  strategyPerformance,
  syncConnectors,
  tradeDistribution,
  trades,
  weekdayPerformance,
  yearlyHeatmap
} from "@/lib/trading-data";
import { cn, downloadFile } from "@/lib/utils";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "metrics", label: "Metrics", icon: Gauge },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
  { id: "journal", label: "Journal", icon: BookOpen },
  { id: "accounts", label: "Accounts", icon: Wallet },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  { id: "sync", label: "Trade Sync", icon: RefreshCw },
  { id: "calculators", label: "Calculators", icon: Calculator },
  { id: "charts", label: "Charts", icon: LineChartIcon },
  { id: "alerts", label: "Alerts", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings }
];

const chartTheme = {
  cyan: "#2ee8ff",
  green: "#21f59b",
  red: "#ff4f6a",
  amber: "#ffcc66",
  violet: "#9b7cff",
  grid: "rgba(255,255,255,0.08)",
  text: "#94a3b8"
};

const balanceGrowth = [
  { month: "Jan", balance: 50340, pnl: 340 },
  { month: "Feb", balance: 51980, pnl: 1640 },
  { month: "Mar", balance: 53620, pnl: 1640 },
  { month: "Apr", balance: 55140, pnl: 1520 },
  { month: "May", balance: 62963, pnl: 7823 }
];

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const shortWeekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function EliteTradesApp() {
  const [activeView, setActiveView] = useState("calendar");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(accounts[0].id);
  const [theme, setTheme] = useState("dark");
  const [commandOpen, setCommandOpen] = useState(false);
  const [journalTrades, setJournalTrades] = useState(trades);
  const metrics = useMemo(() => getMetrics(journalTrades), [journalTrades]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName || "")) {
        event.preventDefault();
        setCommandOpen(true);
      }
      if (event.key.toLowerCase() === "n") setActiveView("journal");
      if (event.key === "Escape") {
        setCommandOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const content = {
    dashboard: <Dashboard metrics={metrics} trades={journalTrades} setActiveView={setActiveView} />,
    metrics: <MetricsPage metrics={metrics} trades={journalTrades} />,
    calendar: <PnlCalendar trades={journalTrades} />,
    journal: <TradeJournal trades={journalTrades} setTrades={setJournalTrades} />,
    accounts: <AccountsPage selectedAccount={selectedAccount} setSelectedAccount={setSelectedAccount} />,
    leaderboard: <LeaderboardPage />,
    sync: <TradeSyncPage />,
    calculators: <CalculatorsPage />,
    charts: <ChartsPage trades={journalTrades} />,
    alerts: <AlertsPage />,
    settings: <SettingsPage theme={theme} setTheme={setTheme} />
  }[activeView];

  return (
    <div className="min-h-screen bg-surface-950 text-white">
      <TerminalBackdrop />
      <div className="relative flex min-h-screen">
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        <main className={cn("min-w-0 flex-1 pb-24 transition-all duration-300 lg:pb-0", collapsed ? "lg:pl-20" : "lg:pl-72")}>
          <Topbar
            activeView={activeView}
            selectedAccount={selectedAccount}
            setSelectedAccount={setSelectedAccount}
            theme={theme}
            setTheme={setTheme}
            setMobileMenuOpen={setMobileMenuOpen}
            setCommandOpen={setCommandOpen}
          />
          <div className="mx-auto grid w-full max-w-[1780px] gap-5 px-4 py-5 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {content}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
        <MobileBottomNav activeView={activeView} setActiveView={setActiveView} />
      </div>
      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen} setActiveView={setActiveView} />
    </div>
  );
}

function TerminalBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(46,232,255,0.16),transparent_28rem),radial-gradient(circle_at_86%_12%,rgba(155,124,255,0.12),transparent_30rem),radial-gradient(circle_at_50%_100%,rgba(33,245,155,0.08),transparent_30rem)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px] opacity-45" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-elite-cyan/70 to-transparent" />
    </div>
  );
}

function Sidebar({ activeView, setActiveView, collapsed, setCollapsed, mobileMenuOpen, setMobileMenuOpen }) {
  const body = (
    <>
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        <button className="flex items-center gap-3" onClick={() => setActiveView("calendar")}>
          <span className="grid size-10 place-items-center rounded-md border border-elite-cyan/40 bg-elite-cyan/10 font-display font-bold text-elite-cyan shadow-glow">
            ET
          </span>
          {!collapsed ? (
            <span className="text-left">
              <span className="block font-display text-sm font-semibold tracking-wide">EliteTrades</span>
              <span className="block text-xs text-slate-500">Institutional analytics</span>
            </span>
          ) : null}
        </button>
        <Button className="hidden lg:inline-flex" variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)} title="Collapse sidebar">
          {collapsed ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
        </Button>
      </div>
      <nav className="grid gap-1 p-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveView(item.id);
                setMobileMenuOpen(false);
              }}
              className={cn(
                "group flex h-11 items-center gap-3 rounded-md border px-3 text-sm font-semibold transition",
                active
                  ? "border-elite-cyan/40 bg-elite-cyan/12 text-white shadow-glow"
                  : "border-transparent text-slate-400 hover:border-white/10 hover:bg-white/[0.055] hover:text-white"
              )}
              title={item.label}
            >
              <Icon className={cn("size-4", active ? "text-elite-cyan" : "text-slate-500 group-hover:text-elite-cyan")} />
              {!collapsed ? <span>{item.label}</span> : null}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto p-3">
        <div className={cn("rounded-lg border border-elite-green/20 bg-elite-green/8 p-3", collapsed && "hidden")}>
          <div className="flex items-center gap-2 text-xs font-semibold text-elite-green">
            <Wifi className="size-4" />
            Live sync online
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-400">MT4, MT5, Binance, and Bybit connectors are staged for API keys.</p>
        </div>
      </div>
    </>
  );

  return (
    <>
      <aside className={cn("fixed inset-y-0 left-0 z-40 hidden border-r border-white/10 bg-surface-950/88 backdrop-blur-xl transition-all duration-300 lg:flex lg:flex-col", collapsed ? "w-20" : "w-72")}>
        {body}
      </aside>
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.aside
            className="fixed inset-y-0 left-0 z-50 flex w-[84vw] max-w-80 flex-col border-r border-white/10 bg-surface-950 p-0 shadow-2xl lg:hidden"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.22 }}
          >
            <Button variant="ghost" size="sm" className="absolute right-3 top-3 z-10" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
              <X className="size-4" />
            </Button>
            {body}
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Topbar({ activeView, selectedAccount, setSelectedAccount, theme, setTheme, setMobileMenuOpen, setCommandOpen }) {
  const page = navItems.find((item) => item.id === activeView)?.label || "EliteTrades";
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-surface-950/78 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1780px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Button className="lg:hidden" variant="ghost" size="sm" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
          <Menu className="size-4" />
        </Button>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-elite-cyan">EliteTrades terminal</p>
          <h1 className="truncate font-display text-lg font-semibold">{page}</h1>
        </div>
        <button
          className="ml-auto hidden h-10 min-w-0 items-center gap-2 rounded-md border border-white/10 bg-white/[0.055] px-3 text-sm text-slate-400 transition hover:border-elite-cyan/40 hover:text-white md:flex md:w-[340px]"
          onClick={() => setCommandOpen(true)}
        >
          <Search className="size-4" />
          Search trades, notes, symbols
          <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 text-[10px]">/</span>
        </button>
        <Select value={selectedAccount} onChange={(event) => setSelectedAccount(event.target.value)} className="hidden w-52 md:block">
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
            </option>
          ))}
        </Select>
        <Button variant="ghost" size="sm" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="Toggle theme">
          {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </Button>
        <Button variant="ghost" size="sm" title="Notifications">
          <Bell className="size-4" />
        </Button>
        <Link href="/login" className="grid size-10 place-items-center rounded-md border border-white/10 bg-white/[0.055] text-slate-300 transition hover:border-elite-cyan/40 hover:text-white" title="Profile">
          <User className="size-4" />
        </Link>
      </div>
    </header>
  );
}

function MobileBottomNav({ activeView, setActiveView }) {
  const mobileItems = navItems.filter((item) => ["dashboard", "calendar", "journal", "charts", "settings"].includes(item.id));
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-white/10 bg-surface-950/92 px-2 py-2 backdrop-blur-xl lg:hidden">
      {mobileItems.map((item) => {
        const Icon = item.icon;
        const active = activeView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={cn("grid place-items-center gap-1 rounded-md px-2 py-2 text-[11px] font-semibold", active ? "bg-elite-cyan/10 text-elite-cyan" : "text-slate-500")}
          >
            <Icon className="size-4" />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

function Dashboard({ metrics, trades, setActiveView }) {
  const equity = buildEquityCurve(trades);
  const [order, setOrder] = useState(["net", "winRate", "profitFactor", "expectancy", "drawdown", "balance", "count", "hold"]);
  const dragged = useRef(null);
  const metricCards = {
    net: { label: "Net Profit/Loss", value: metrics.net, type: "money", icon: TrendingUp, tone: metrics.net >= 0 ? "success" : "danger" },
    winRate: { label: "Win Rate", value: metrics.winRate, suffix: "%", icon: Trophy, tone: "info" },
    profitFactor: { label: "Profit Factor", value: metrics.profitFactor, precision: 2, icon: Gauge, tone: "violet" },
    expectancy: { label: "Expectancy", value: metrics.expectancy, type: "money", icon: Sparkles, tone: "success" },
    drawdown: { label: "Max Drawdown", value: metrics.maxDrawdown, type: "money", icon: TrendingDown, tone: "danger" },
    balance: { label: "Current Balance", value: metrics.currentBalance, type: "money", icon: Wallet, tone: "info" },
    count: { label: "Trade Count", value: metrics.tradeCount, icon: BarChart3, tone: "neutral" },
    hold: { label: "Avg Hold Time", value: metrics.avgHoldTime, suffix: "m", icon: Clock3, tone: "warning" }
  };

  function onDrop(target) {
    const source = dragged.current;
    if (!source || source === target) return;
    setOrder((current) => {
      const next = current.filter((id) => id !== source);
      next.splice(next.indexOf(target), 0, source);
      return next;
    });
  }

  return (
    <div className="grid gap-5">
      <ViewHeader
        eyebrow="Command center"
        title="Trading performance, journal discipline, and account health in one terminal"
        action={
          <Button variant="primary" onClick={() => setActiveView("journal")}>
            <Plus className="size-4" />
            Add trade
          </Button>
        }
      />
      <section className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <Card className="overflow-hidden">
          <CardHeader>
            <div>
              <CardTitle>Balance growth</CardTitle>
              <p className="mt-1 text-sm text-slate-400">Account equity with net P&L overlay.</p>
            </div>
            <Badge variant="success">+{formatPercent(15.6)} YTD</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={balanceGrowth}>
                  <defs>
                    <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chartTheme.cyan} stopOpacity={0.38} />
                      <stop offset="100%" stopColor={chartTheme.cyan} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={chartTheme.grid} vertical={false} />
                  <XAxis dataKey="month" stroke={chartTheme.text} tickLine={false} axisLine={false} />
                  <YAxis stroke={chartTheme.text} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Math.round(value / 1000)}K`} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="balance" stroke={chartTheme.cyan} fill="url(#equityFill)" strokeWidth={3} />
                  <Bar dataKey="pnl" fill={chartTheme.green} radius={[4, 4, 0, 0]} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <EliteAiPanel />
      </section>
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {order.map((id) => (
          <div
            key={id}
            draggable
            onDragStart={() => {
              dragged.current = id;
            }}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => onDrop(id)}
          >
            <MetricCard {...metricCards[id]} />
          </div>
        ))}
      </section>
      <section className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <MiniCalendar trades={trades} onOpen={() => setActiveView("calendar")} />
        <RecentTrades trades={trades.slice(-6).reverse()} />
      </section>
      <section className="grid gap-5 lg:grid-cols-3">
        <StatStrip title="Best Trade" value={formatCurrency(metrics.bestTrade.pnl, true)} label={`${metrics.bestTrade.symbol} - ${metrics.bestTrade.strategy}`} tone="success" />
        <StatStrip title="Worst Trade" value={formatCurrency(metrics.worstTrade.pnl, true)} label={`${metrics.worstTrade.symbol} - ${metrics.worstTrade.mistake}`} tone="danger" />
        <StatStrip title="Win/Loss Streak" value={metrics.winLossStreak} label={`${metrics.streaks.longestWinningStreak} day longest winning streak`} tone="info" />
      </section>
    </div>
  );
}

function ViewHeader({ eyebrow, title, action }) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-elite-cyan">{eyebrow}</p>
        <h2 className="mt-2 max-w-4xl font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function MetricCard({ label, value, type, suffix = "", precision = 0, icon: Icon, tone = "neutral" }) {
  const display = type === "money" ? formatCurrency(value, true) : `${Number(value).toFixed(precision)}${suffix}`;
  const toneClass = {
    success: "text-elite-green border-elite-green/25 bg-elite-green/8",
    danger: "text-elite-red border-elite-red/25 bg-elite-red/8",
    info: "text-elite-cyan border-elite-cyan/25 bg-elite-cyan/8",
    warning: "text-elite-amber border-elite-amber/25 bg-elite-amber/8",
    violet: "text-elite-violet border-elite-violet/25 bg-elite-violet/8",
    neutral: "text-slate-300 border-white/10 bg-white/[0.055]"
  }[tone];

  return (
    <Card className="group cursor-grab p-4 transition hover:-translate-y-0.5 hover:border-elite-cyan/35 active:cursor-grabbing">
      <div className="flex items-center justify-between gap-3">
        <span className={cn("grid size-10 place-items-center rounded-md border", toneClass)}>
          <Icon className="size-4" />
        </span>
        <SlidersHorizontal className="size-4 text-slate-600 opacity-0 transition group-hover:opacity-100" />
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className="mt-2 font-display text-2xl font-semibold text-white">{display}</p>
    </Card>
  );
}

function StatStrip({ title, value, label, tone }) {
  return (
    <Card className="p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{title}</p>
      <p className={cn("mt-2 font-display text-3xl font-semibold", tone === "success" && "text-elite-green", tone === "danger" && "text-elite-red", tone === "info" && "text-elite-cyan")}>{value}</p>
      <p className="mt-2 text-sm text-slate-400">{label}</p>
    </Card>
  );
}

function EliteAiPanel() {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-elite-violet to-transparent" />
      <CardHeader>
        <div>
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-md border border-elite-violet/35 bg-elite-violet/10 text-elite-violet">
              <Bot className="size-4" />
            </span>
            <CardTitle>Elite AI</CardTitle>
          </div>
          <p className="mt-2 text-sm text-slate-400">Behavior analysis, discipline feedback, and weekly reports.</p>
        </div>
      </CardHeader>
      <CardContent className="grid gap-3">
        {aiInsights.slice(0, 4).map((insight) => (
          <div key={insight} className="rounded-md border border-white/10 bg-black/20 p-3 text-sm leading-6 text-slate-300">
            {insight}
          </div>
        ))}
        <Button variant="secondary">
          <Sparkles className="size-4" />
          Generate weekly report
        </Button>
      </CardContent>
    </Card>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-white/10 bg-surface-900/95 p-3 text-sm shadow-xl backdrop-blur-xl">
      <p className="font-semibold text-white">{label}</p>
      {payload.map((item) => (
        <p key={item.dataKey} className="text-slate-300">
          {item.name || item.dataKey}: {typeof item.value === "number" ? formatCurrency(item.value, true) : item.value}
        </p>
      ))}
    </div>
  );
}

function PnlCalendar({ trades }) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 4, 1));
  const [mode, setMode] = useState("monthly");
  const [selectedDay, setSelectedDay] = useState(null);
  const [snapshotMode, setSnapshotMode] = useState(false);
  const touchStartX = useRef(0);
  const days = useMemo(() => calendarDays(currentMonth.getFullYear(), currentMonth.getMonth(), trades), [currentMonth, trades]);
  const daily = useMemo(() => getDailyStats(trades), [trades]);
  const monthStats = days.filter((day) => day.inMonth && day.stats);
  const monthPnl = monthStats.reduce((sum, day) => sum + day.stats.pnl, 0);
  const maxAbs = Math.max(1, ...days.map((day) => Math.abs(day.stats?.pnl || 0)));
  const streaks = getMetrics(trades).streaks;

  function shiftMonth(delta) {
    setCurrentMonth((date) => new Date(date.getFullYear(), date.getMonth() + delta, 1));
  }

  function onTouchEnd(event) {
    const diff = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 55) shiftMonth(diff > 0 ? -1 : 1);
  }

  function exportCalendarImage() {
    const cells = days.map((day, index) => {
      const x = (index % 7) * 120 + 18;
      const y = Math.floor(index / 7) * 88 + 86;
      const fill = day.stats?.pnl > 0 ? "#12382a" : day.stats?.pnl < 0 ? "#3a141b" : "#121826";
      const text = day.stats ? `${day.stats.pnl > 0 ? "+" : ""}$${Math.round(day.stats.pnl)}` : "No trade";
      return `<rect x="${x}" y="${y}" width="104" height="72" rx="8" fill="${fill}" stroke="#243142"/><text x="${x + 10}" y="${y + 26}" fill="#ffffff" font-size="18" font-family="Inter">${day.date.getDate()}</text><text x="${x + 10}" y="${y + 54}" fill="#94a3b8" font-size="13" font-family="Inter">${text}</text>`;
    }).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="876" height="650" viewBox="0 0 876 650"><rect width="876" height="650" fill="#030610"/><text x="18" y="44" fill="#2ee8ff" font-size="18" font-family="Inter" font-weight="700">EliteTrades P&L Calendar</text><text x="18" y="68" fill="#ffffff" font-size="22" font-family="Inter" font-weight="700">${monthNames[currentMonth.getMonth()]} ${currentMonth.getFullYear()} - ${formatCurrency(monthPnl, true)}</text>${cells}</svg>`;
    downloadFile(`elitetrades-${currentMonth.getFullYear()}-${currentMonth.getMonth() + 1}-calendar.svg`, svg, "image/svg+xml;charset=utf-8");
  }

  return (
    <div className="grid gap-5">
      <ViewHeader
        eyebrow="Signature feature"
        title="Full-screen interactive P&L calendar built for visual discipline"
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => setSnapshotMode(!snapshotMode)}>
              <Share2 className="size-4" />
              Snapshot mode
            </Button>
            <Button variant="primary" onClick={exportCalendarImage}>
              <ImageDown className="size-4" />
              Export image
            </Button>
          </div>
        }
      />
      <section className="grid gap-4 lg:grid-cols-[1fr_380px]">
        <Card className={cn("overflow-hidden", snapshotMode && "border-elite-cyan/50 shadow-glow")}>
          <div className="flex flex-col gap-4 border-b border-white/10 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" onClick={() => shiftMonth(-1)} aria-label="Previous month">
                  <ChevronLeft className="size-4" />
                </Button>
                <h2 className="font-display text-2xl font-semibold">
                  {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </h2>
                <Button variant="ghost" size="sm" onClick={() => shiftMonth(1)} aria-label="Next month">
                  <ChevronRight className="size-4" />
                </Button>
              </div>
              <p className={cn("mt-1 text-sm font-semibold", monthPnl >= 0 ? "text-elite-green" : "text-elite-red")}>
                {monthPnl >= 0 ? "+" : ""}
                {formatCurrency(monthPnl, true)} monthly net P&L
              </p>
            </div>
            <SegmentedControl
              value={mode}
              onChange={setMode}
              items={[
                ["monthly", "Monthly"],
                ["weekly", "Weekly"],
                ["yearly", "Yearly heatmap"],
                ["streak", "Streak"]
              ]}
            />
          </div>
          <div
            className="p-4"
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0].clientX;
            }}
            onTouchEnd={onTouchEnd}
            style={{ touchAction: "pan-y pinch-zoom" }}
          >
            {mode === "monthly" ? (
              <MonthlyCalendarGrid days={days} maxAbs={maxAbs} onSelect={setSelectedDay} />
            ) : null}
            {mode === "weekly" ? <WeeklyCalendarGrid days={days} maxAbs={maxAbs} onSelect={setSelectedDay} /> : null}
            {mode === "yearly" ? <YearlyHeatmap year={currentMonth.getFullYear()} /> : null}
            {mode === "streak" ? <StreakMode daily={daily} streaks={streaks} /> : null}
          </div>
        </Card>
        <CalendarInsights monthStats={monthStats} streaks={streaks} />
      </section>
      <DayDetailsDialog day={selectedDay} onOpenChange={() => setSelectedDay(null)} />
    </div>
  );
}

function SegmentedControl({ value, onChange, items }) {
  return (
    <div className="flex max-w-full gap-1 overflow-x-auto rounded-md border border-white/10 bg-black/20 p-1">
      {items.map(([id, label]) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={cn("h-9 shrink-0 rounded px-3 text-xs font-semibold transition", value === id ? "bg-elite-cyan text-surface-950" : "text-slate-400 hover:bg-white/[0.06] hover:text-white")}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function MonthlyCalendarGrid({ days, maxAbs, onSelect }) {
  return (
    <div className="grid gap-2">
      <div className="grid grid-cols-7 gap-2">
        {shortWeekdays.map((day) => (
          <div key={day} className="px-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => (
          <CalendarTile key={day.key} day={day} maxAbs={maxAbs} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

function CalendarTile({ day, maxAbs, onSelect }) {
  const pnl = day.stats?.pnl || 0;
  const intensity = Math.min(1, Math.abs(pnl) / maxAbs);
  const positive = pnl > 0;
  const negative = pnl < 0;
  const style = day.stats
    ? {
        background: positive
          ? `linear-gradient(145deg, rgba(33,245,155,${0.08 + intensity * 0.32}), rgba(4,12,16,0.86))`
          : `linear-gradient(145deg, rgba(255,79,106,${0.08 + intensity * 0.34}), rgba(9,6,12,0.9))`,
        boxShadow: positive
          ? `0 0 ${12 + intensity * 32}px rgba(33,245,155,${0.14 + intensity * 0.26})`
          : `0 0 ${12 + intensity * 32}px rgba(255,79,106,${0.12 + intensity * 0.22})`
      }
    : {};

  return (
    <motion.button
      type="button"
      whileHover={{ y: -4, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => day.stats && onSelect(day)}
      className={cn(
        "group min-h-[112px] rounded-lg border p-2 text-left transition sm:min-h-[138px]",
        day.inMonth ? "border-white/10 bg-white/[0.035]" : "border-white/[0.04] bg-white/[0.015] opacity-45",
        positive && "border-elite-green/35",
        negative && "border-elite-red/35",
        !day.stats && "cursor-default"
      )}
      style={style}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-400">{day.date.getDate()}</span>
        {day.stats ? <span className={cn("size-2 rounded-full", positive ? "bg-elite-green" : "bg-elite-red")} /> : null}
      </div>
      <div className="mt-4 grid gap-1">
        <p className={cn("truncate font-display text-base font-semibold sm:text-xl", positive && "text-elite-green", negative && "text-elite-red", !day.stats && "text-slate-600")}>
          {day.stats ? `${pnl > 0 ? "+" : ""}${formatCurrency(pnl, true)}` : "No trade"}
        </p>
        {day.stats ? (
          <>
            <p className="text-xs text-slate-300">{day.stats.count} trades</p>
            <p className="text-xs text-slate-400">{Math.round(day.stats.winRate)}% WR</p>
          </>
        ) : (
          <p className="text-xs text-slate-600">Dark day</p>
        )}
      </div>
      {day.stats ? <div className="mt-3 h-1 rounded-full bg-white/10"><div className={cn("h-full rounded-full", positive ? "bg-elite-green" : "bg-elite-red")} style={{ width: `${Math.max(16, intensity * 100)}%` }} /></div> : null}
    </motion.button>
  );
}

function WeeklyCalendarGrid({ days, maxAbs, onSelect }) {
  const weeks = Array.from({ length: 6 }, (_, index) => days.slice(index * 7, index * 7 + 7));
  return (
    <div className="grid gap-3">
      {weeks.map((week, index) => {
        const total = week.reduce((sum, day) => sum + (day.stats?.pnl || 0), 0);
        return (
          <div key={index} className="grid gap-2 rounded-lg border border-white/10 bg-black/20 p-2 md:grid-cols-[120px_1fr]">
            <div className="flex items-center justify-between md:grid">
              <p className="text-sm font-semibold text-slate-300">Week {index + 1}</p>
              <p className={cn("font-display text-lg font-semibold", total >= 0 ? "text-elite-green" : "text-elite-red")}>{total >= 0 ? "+" : ""}{formatCurrency(total, true)}</p>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {week.map((day) => (
                <CalendarTile key={day.key} day={day} maxAbs={maxAbs} onSelect={onSelect} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function YearlyHeatmap({ year }) {
  const data = yearlyHeatmap(year);
  const maxAbs = Math.max(...data.map((day) => Math.abs(day.pnl)), 1);
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold">Yearly heatmap</h3>
          <p className="text-sm text-slate-400">Optimized rendering for years of daily performance history.</p>
        </div>
        <Badge variant="info">{year}</Badge>
      </div>
      <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2">
        {data.map((day) => {
          const intensity = Math.min(1, Math.abs(day.pnl) / maxAbs);
          const color = day.pnl > 0
            ? `rgba(33,245,155,${0.12 + intensity * 0.74})`
            : day.pnl < 0
              ? `rgba(255,79,106,${0.12 + intensity * 0.7})`
              : "rgba(255,255,255,0.045)";
          return <div key={day.date} title={`${day.date}: ${formatCurrency(day.pnl, true)}`} className="size-4 shrink-0 rounded-[3px] border border-white/[0.04]" style={{ background: color }} />;
        })}
      </div>
    </div>
  );
}

function StreakMode({ daily, streaks }) {
  return (
    <div className="grid gap-5">
      <div className="grid gap-3 md:grid-cols-4">
        <StatStrip title="Current winning streak" value={`${streaks.currentWinningStreak} days`} label="Green days currently active" tone="success" />
        <StatStrip title="Longest winning streak" value={`${streaks.longestWinningStreak} days`} label="Best consistency run" tone="success" />
        <StatStrip title="Current losing streak" value={`${streaks.currentLosingStreak} days`} label="Red-day cluster" tone="danger" />
        <StatStrip title="Consistency score" value={`${streaks.consistencyScore}/100`} label="Process quality estimate" tone="info" />
      </div>
      <div className="rounded-lg border border-white/10 bg-black/20 p-4">
        <div className="mb-4 flex flex-wrap gap-2">
          <Badge variant="success">7 Green Days potential</Badge>
          <Badge variant="warning">Revenge trading risk detected</Badge>
          <Badge variant="info">Reduce size after streak highs</Badge>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {daily.map((day) => (
            <div key={day.date} className="grid min-w-28 gap-2 rounded-md border border-white/10 bg-white/[0.035] p-3">
              <p className="text-xs text-slate-500">{day.date.slice(5)}</p>
              <p className={cn("font-display text-lg font-semibold", day.pnl >= 0 ? "text-elite-green" : "text-elite-red")}>{day.pnl >= 0 ? "+" : ""}{formatCurrency(day.pnl, true)}</p>
              <span className={cn("h-1 rounded-full", day.pnl >= 0 ? "bg-elite-green" : "bg-elite-red")} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CalendarInsights({ monthStats, streaks }) {
  const best = [...monthStats].sort((a, b) => (b.stats?.pnl || 0) - (a.stats?.pnl || 0))[0];
  const worst = [...monthStats].sort((a, b) => (a.stats?.pnl || 0) - (b.stats?.pnl || 0))[0];
  return (
    <div className="grid gap-4">
      <Card className="p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-elite-cyan">Calendar analytics</p>
        <div className="mt-4 grid gap-3">
          <InsightRow label="Best day" value={best?.key || "N/A"} detail={best?.stats ? formatCurrency(best.stats.pnl, true) : "No trades"} tone="success" />
          <InsightRow label="Worst day" value={worst?.key || "N/A"} detail={worst?.stats ? formatCurrency(worst.stats.pnl, true) : "No trades"} tone="danger" />
          <InsightRow label="Current streak" value={`${streaks.currentWinningStreak}W / ${streaks.currentLosingStreak}L`} detail="Measured by daily P&L" tone="info" />
          <InsightRow label="Consistency score" value={`${streaks.consistencyScore}/100`} detail="Process and variance score" tone="warning" />
        </div>
      </Card>
      <EliteAiPanel />
    </div>
  );
}

function InsightRow({ label, value, detail, tone }) {
  return (
    <div className="rounded-md border border-white/10 bg-black/20 p-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-slate-400">{label}</span>
        <Badge variant={tone}>{value}</Badge>
      </div>
      <p className="mt-2 text-sm text-slate-300">{detail}</p>
    </div>
  );
}

function DayDetailsDialog({ day, onOpenChange }) {
  const open = Boolean(day);
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={day ? `${day.key} trade review` : "Trade review"} className="max-w-5xl">
      {day?.stats ? (
        <div className="grid gap-4">
          <div className="grid gap-3 md:grid-cols-4">
            <StatStrip title="Net P&L" value={`${day.stats.pnl > 0 ? "+" : ""}${formatCurrency(day.stats.pnl, true)}`} label={`${day.stats.count} trades`} tone={day.stats.pnl >= 0 ? "success" : "danger"} />
            <StatStrip title="Win rate" value={`${Math.round(day.stats.winRate)}%`} label={`${day.stats.wins} wins / ${day.stats.losses} losses`} tone="info" />
            <StatStrip title="Best trade" value={formatCurrency(day.stats.bestTrade.pnl, true)} label={day.stats.bestTrade.symbol} tone="success" />
            <StatStrip title="Worst trade" value={formatCurrency(day.stats.worstTrade.pnl, true)} label={day.stats.worstTrade.symbol} tone="danger" />
          </div>
          <div className="grid gap-3">
            {day.stats.trades.map((trade) => (
              <div key={trade.id} className="grid gap-4 rounded-lg border border-white/10 bg-black/20 p-4 lg:grid-cols-[180px_1fr]">
                <div className="grid h-32 place-items-center rounded-md border border-white/10 bg-[linear-gradient(135deg,rgba(46,232,255,0.16),rgba(33,245,155,0.08)),linear-gradient(45deg,rgba(255,255,255,0.05)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.05)_50%,rgba(255,255,255,0.05)_75%,transparent_75%)] bg-[size:100%_100%,18px_18px] text-center text-xs font-semibold text-slate-300">
                  Screenshot<br />{trade.screenshot}
                </div>
                <div className="grid gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={trade.pnl >= 0 ? "success" : "danger"}>{trade.pnl >= 0 ? "+" : ""}{formatCurrency(trade.pnl, true)}</Badge>
                    <Badge variant="info">{trade.symbol}</Badge>
                    <Badge>{trade.side}</Badge>
                    <Badge variant="violet">{trade.strategy}</Badge>
                    <Badge variant="warning">{trade.mood}</Badge>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{trade.notes}</p>
                  <div className="grid gap-2 text-sm text-slate-400 md:grid-cols-3">
                    <span>Session: {trade.session}</span>
                    <span>RR: {riskReward(trade).toFixed(2)}</span>
                    <span>Duration: {minutesBetween(trade.openTime, trade.closeTime)}m</span>
                    <span>Mistake: {trade.mistake}</span>
                    <span>Volume: {trade.volume.toLocaleString()}</span>
                    <span>Fees: {formatCurrency(trade.fees)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </Dialog>
  );
}

function MiniCalendar({ trades, onOpen }) {
  const days = calendarDays(2026, 4, trades);
  const maxAbs = Math.max(1, ...days.map((day) => Math.abs(day.stats?.pnl || 0)));
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>P&L Calendar preview</CardTitle>
          <p className="mt-1 text-sm text-slate-400">Open the signature calendar for full review mode.</p>
        </div>
        <Button variant="secondary" size="sm" onClick={onOpen}>
          Open
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1.5">
          {days.slice(0, 35).map((day) => {
            const pnl = day.stats?.pnl || 0;
            const intensity = Math.min(1, Math.abs(pnl) / maxAbs);
            return (
              <div
                key={day.key}
                title={`${day.key}: ${formatCurrency(pnl, true)}`}
                className="aspect-square rounded-[4px] border border-white/[0.04]"
                style={{ background: pnl > 0 ? `rgba(33,245,155,${0.1 + intensity * 0.6})` : pnl < 0 ? `rgba(255,79,106,${0.1 + intensity * 0.6})` : "rgba(255,255,255,0.04)" }}
              />
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function RecentTrades({ trades }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent trades</CardTitle>
        <Badge variant="info">{trades.length} synced</Badge>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="text-xs uppercase tracking-[0.14em] text-slate-500">
            <tr>
              <th className="py-2">Symbol</th>
              <th>Strategy</th>
              <th>Session</th>
              <th>P&L</th>
              <th>Mood</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade) => (
              <tr key={trade.id} className="border-t border-white/10">
                <td className="py-3 font-semibold text-white">{trade.symbol}</td>
                <td className="text-slate-400">{trade.strategy}</td>
                <td className="text-slate-400">{trade.session}</td>
                <td className={cn("font-semibold", trade.pnl >= 0 ? "text-elite-green" : "text-elite-red")}>{trade.pnl >= 0 ? "+" : ""}{formatCurrency(trade.pnl, true)}</td>
                <td className="text-slate-400">{trade.mood}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

function MetricsPage({ metrics, trades }) {
  const monthly = monthlyOverview(trades);
  return (
    <div className="grid gap-5">
      <ViewHeader eyebrow="Metrics lab" title="Deep performance ratios, streaks, risk, and execution quality" />
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <StatStrip title="Net Profit/Loss" value={formatCurrency(metrics.net, true)} label="Closed-trade net result" tone={metrics.net >= 0 ? "success" : "danger"} />
        <StatStrip title="Profit Factor" value={metrics.profitFactor.toFixed(2)} label="Gross wins over gross losses" tone="info" />
        <StatStrip title="Expectancy" value={formatCurrency(metrics.expectancy, true)} label="Average P&L per trade" tone="success" />
        <StatStrip title="Max Drawdown" value={formatCurrency(metrics.maxDrawdown, true)} label="Largest equity decline" tone="danger" />
      </section>
      <section className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Monthly overview" data={monthly} chart="bar" />
        <ChartCard title="Drawdown control" data={buildDrawdownSeries(buildEquityCurve(trades))} chart="drawdown" />
      </section>
    </div>
  );
}

function TradeJournal({ trades: sourceTrades, setTrades }) {
  const [query, setQuery] = useState("");
  const [strategy, setStrategy] = useState("All");
  const [side, setSide] = useState("All");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({ field: "closeTime", dir: "desc" });
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const pageSize = 8;
  const filtered = sourceTrades
    .filter((trade) => [trade.symbol, trade.strategy, trade.mood, trade.notes].join(" ").toLowerCase().includes(query.toLowerCase()))
    .filter((trade) => strategy === "All" || trade.strategy === strategy)
    .filter((trade) => side === "All" || trade.side === side)
    .sort((a, b) => {
      const aValue = a[sort.field];
      const bValue = b[sort.field];
      const result = aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      return sort.dir === "asc" ? result : -result;
    });
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  function exportCsv() {
    const headers = ["id", "symbol", "side", "entry", "exit", "stopLoss", "takeProfit", "lotSize", "fees", "openTime", "closeTime", "pnl", "strategy", "mood", "session", "notes"];
    const rows = [headers.join(","), ...filtered.map((trade) => headers.map((key) => JSON.stringify(trade[key] ?? "")).join(","))];
    downloadFile("elitetrades-journal.csv", rows.join("\n"), "text/csv;charset=utf-8");
  }

  function handleDelete(id) {
    setTrades((current) => current.filter((trade) => trade.id !== id));
  }

  function handleSort(field) {
    setSort((current) => ({ field, dir: current.field === field && current.dir === "asc" ? "desc" : "asc" }));
  }

  return (
    <div className="grid gap-5">
      <ViewHeader
        eyebrow="Trade journal"
        title="Searchable, filterable, exportable trade records with notes, emotions, and screenshots"
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={exportCsv}>
              <Download className="size-4" />
              CSV export
            </Button>
            <Button variant="primary" onClick={() => { setEditing(null); setModalOpen(true); }}>
              <Plus className="size-4" />
              Add trade
            </Button>
          </div>
        }
      />
      <Card>
        <div className="grid gap-3 border-b border-white/10 p-4 lg:grid-cols-[1fr_180px_140px_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search symbols, notes, strategies" className="pl-10" />
          </div>
          <Select value={strategy} onChange={(event) => setStrategy(event.target.value)}>
            <option>All</option>
            {strategies.map((item) => <option key={item.name}>{item.name}</option>)}
          </Select>
          <Select value={side} onChange={(event) => setSide(event.target.value)}>
            <option>All</option>
            <option>Buy</option>
            <option>Sell</option>
          </Select>
          <Button variant="secondary">
            <Filter className="size-4" />
            Filters
          </Button>
        </div>
        <CardContent className="overflow-x-auto pt-4">
          <table className="w-full min-w-[1060px] text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.14em] text-slate-500">
              <tr>
                {[
                  ["symbol", "Symbol"],
                  ["side", "Side"],
                  ["entry", "Entry"],
                  ["exit", "Exit"],
                  ["pnl", "P&L"],
                  ["strategy", "Strategy"],
                  ["session", "Session"],
                  ["mood", "Mood"],
                  ["closeTime", "Close time"]
                ].map(([field, label]) => (
                  <th key={field} className="cursor-pointer py-2" onClick={() => handleSort(field)}>
                    {label}
                  </th>
                ))}
                <th className="py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((trade) => (
                <tr key={trade.id} className="border-t border-white/10">
                  <td className="py-3 font-semibold text-white">{trade.symbol}</td>
                  <td><Badge variant={trade.side === "Buy" ? "success" : "danger"}>{trade.side}</Badge></td>
                  <td className="text-slate-400">{trade.entry}</td>
                  <td className="text-slate-400">{trade.exit}</td>
                  <td className={cn("font-semibold", trade.pnl >= 0 ? "text-elite-green" : "text-elite-red")}>{trade.pnl >= 0 ? "+" : ""}{formatCurrency(trade.pnl, true)}</td>
                  <td className="text-slate-400">{trade.strategy}</td>
                  <td className="text-slate-400">{trade.session}</td>
                  <td className="text-slate-400">{trade.mood}</td>
                  <td className="text-slate-400">{dateKey(trade.closeTime)}</td>
                  <td className="flex justify-end gap-2 py-2">
                    <Button variant="ghost" size="sm" onClick={() => { setEditing(trade); setModalOpen(true); }} title="Edit trade">
                      <Pencil className="size-4" />
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(trade.id)} title="Delete trade">
                      <Trash2 className="size-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-sm text-slate-500">Page {page} of {pages}</p>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage((item) => Math.max(1, item - 1))}>Previous</Button>
              <Button variant="secondary" size="sm" disabled={page === pages} onClick={() => setPage((item) => Math.min(pages, item + 1))}>Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
      <TradeFormDialog
        open={modalOpen}
        trade={editing}
        onOpenChange={setModalOpen}
        onSave={(trade) => {
          setTrades((current) => editing ? current.map((item) => item.id === editing.id ? trade : item) : [trade, ...current]);
          setModalOpen(false);
        }}
      />
    </div>
  );
}

function TradeFormDialog({ open, onOpenChange, onSave, trade }) {
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = {
      ...(trade || {}),
      id: trade?.id || `T-${Math.floor(Math.random() * 9000 + 1000)}`,
      accountId: "acc-prop-1",
      symbol: String(form.get("symbol") || "NAS100").toUpperCase(),
      side: form.get("side") || "Buy",
      entry: Number(form.get("entry") || 0),
      exit: Number(form.get("exit") || 0),
      stopLoss: Number(form.get("stopLoss") || 0),
      takeProfit: Number(form.get("takeProfit") || 0),
      lotSize: Number(form.get("lotSize") || 1),
      fees: Number(form.get("fees") || 0),
      openTime: form.get("openTime") || new Date().toISOString(),
      closeTime: form.get("closeTime") || new Date().toISOString(),
      pnl: Number(form.get("pnl") || 0),
      strategy: form.get("strategy") || "Liquidity Sweep",
      mood: form.get("mood") || "Focused",
      session: form.get("session") || "London",
      volume: Number(form.get("volume") || 25000),
      screenshot: "Uploaded trade screenshot",
      notes: form.get("notes") || "",
      mistake: form.get("mistake") || "None"
    };
    onSave(next);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={trade ? "Edit trade" : "Add trade"}>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-3 md:grid-cols-3">
          <Input name="symbol" defaultValue={trade?.symbol} placeholder="Symbol" required />
          <Select name="side" defaultValue={trade?.side || "Buy"}><option>Buy</option><option>Sell</option></Select>
          <Select name="strategy" defaultValue={trade?.strategy || "Liquidity Sweep"}>{strategies.map((item) => <option key={item.name}>{item.name}</option>)}</Select>
          <Input name="entry" type="number" step="any" defaultValue={trade?.entry} placeholder="Entry" />
          <Input name="exit" type="number" step="any" defaultValue={trade?.exit} placeholder="Exit" />
          <Input name="stopLoss" type="number" step="any" defaultValue={trade?.stopLoss} placeholder="Stop loss" />
          <Input name="takeProfit" type="number" step="any" defaultValue={trade?.takeProfit} placeholder="Take profit" />
          <Input name="lotSize" type="number" step="any" defaultValue={trade?.lotSize} placeholder="Lot size" />
          <Input name="fees" type="number" step="any" defaultValue={trade?.fees} placeholder="Fees" />
          <Input name="openTime" type="datetime-local" defaultValue={trade?.openTime?.slice(0, 16)} />
          <Input name="closeTime" type="datetime-local" defaultValue={trade?.closeTime?.slice(0, 16)} />
          <Input name="pnl" type="number" step="any" defaultValue={trade?.pnl} placeholder="Profit/Loss" />
          <Select name="mood" defaultValue={trade?.mood || "Focused"}><option>Focused</option><option>Calm</option><option>Patient</option><option>Disciplined</option><option>Impatient</option><option>Rushed</option><option>Frustrated</option><option>Anxious</option></Select>
          <Select name="session" defaultValue={trade?.session || "London"}><option>Asia</option><option>London</option><option>New York</option></Select>
          <Input name="volume" type="number" defaultValue={trade?.volume} placeholder="Volume traded" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <Textarea name="notes" defaultValue={trade?.notes} placeholder="Journal notes" />
          <Textarea name="mistake" defaultValue={trade?.mistake} placeholder="Mistakes made" />
        </div>
        <label className="flex cursor-pointer items-center justify-center gap-3 rounded-lg border border-dashed border-white/20 bg-white/[0.035] p-6 text-sm font-semibold text-slate-400 transition hover:border-elite-cyan/40 hover:text-white">
          <UploadCloud className="size-5" />
          Upload screenshot
          <input type="file" accept="image/*" className="hidden" />
        </label>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" variant="primary">Save trade</Button>
        </div>
      </form>
    </Dialog>
  );
}

function AnalyticsCharts({ trades }) {
  const equity = buildEquityCurve(trades);
  const weekday = weekdayPerformance(trades);
  const strategy = strategyPerformance(trades);
  const sessions = sessionPerformance(trades);
  const distribution = tradeDistribution(trades);
  return (
    <section className="grid gap-5 xl:grid-cols-2">
      <ChartCard title="Equity curve" data={equity} chart="equity" />
      <ChartCard title="Profit by weekday" data={weekday} chart="weekday" />
      <ChartCard title="Strategy allocation" data={strategy} chart="strategy" />
      <ChartCard title="Trade distribution" data={distribution} chart="distribution" />
      <ChartCard title="Session performance" data={sessions} chart="session" />
      <ChartCard title="Cumulative drawdown" data={buildDrawdownSeries(equity)} chart="drawdown" />
    </section>
  );
}

function ChartCard({ title, data, chart }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            {chart === "equity" ? (
              <LineChart data={data}>
                <CartesianGrid stroke={chartTheme.grid} vertical={false} />
                <XAxis dataKey="date" stroke={chartTheme.text} tickLine={false} axisLine={false} />
                <YAxis stroke={chartTheme.text} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Math.round(value / 1000)}K`} />
                <Tooltip content={<ChartTooltip />} />
                <Line type="monotone" dataKey="equity" stroke={chartTheme.cyan} strokeWidth={3} dot={false} />
              </LineChart>
            ) : chart === "weekday" ? (
              <BarChart data={data}>
                <CartesianGrid stroke={chartTheme.grid} vertical={false} />
                <XAxis dataKey="weekday" stroke={chartTheme.text} tickLine={false} axisLine={false} />
                <YAxis stroke={chartTheme.text} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="pnl" radius={[4, 4, 0, 0]}>
                  {data.map((item) => <Cell key={item.weekday} fill={item.pnl >= 0 ? chartTheme.green : chartTheme.red} />)}
                </Bar>
              </BarChart>
            ) : chart === "strategy" ? (
              <PieChart>
                <Tooltip content={<ChartTooltip />} />
                <Pie data={data} dataKey="pnl" nameKey="name" innerRadius={64} outerRadius={104} paddingAngle={4}>
                  {data.map((item, index) => <Cell key={item.name} fill={strategies[index % strategies.length].color} />)}
                </Pie>
              </PieChart>
            ) : chart === "distribution" ? (
              <BarChart data={data}>
                <CartesianGrid stroke={chartTheme.grid} vertical={false} />
                <XAxis dataKey="name" stroke={chartTheme.text} tickLine={false} axisLine={false} />
                <YAxis stroke={chartTheme.text} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="trades" fill={chartTheme.violet} radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : chart === "session" ? (
              <RadarChart data={data}>
                <PolarGrid stroke={chartTheme.grid} />
                <PolarAngleAxis dataKey="session" stroke={chartTheme.text} />
                <Radar dataKey="pnl" stroke={chartTheme.cyan} fill={chartTheme.cyan} fillOpacity={0.26} />
                <Tooltip content={<ChartTooltip />} />
              </RadarChart>
            ) : chart === "drawdown" ? (
              <AreaChart data={data}>
                <CartesianGrid stroke={chartTheme.grid} vertical={false} />
                <XAxis dataKey="date" stroke={chartTheme.text} tickLine={false} axisLine={false} />
                <YAxis stroke={chartTheme.text} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="drawdown" stroke={chartTheme.red} fill={chartTheme.red} fillOpacity={0.22} />
              </AreaChart>
            ) : (
              <BarChart data={data}>
                <CartesianGrid stroke={chartTheme.grid} vertical={false} />
                <XAxis dataKey="month" stroke={chartTheme.text} tickLine={false} axisLine={false} />
                <YAxis stroke={chartTheme.text} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="pnl" fill={chartTheme.green} radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function ChartsPage({ trades }) {
  return (
    <div className="grid gap-5">
      <ViewHeader eyebrow="Advanced analytics" title="Equity curve, profit calendar, strategy mix, risk, drawdown, and return distribution" />
      <AnalyticsCharts trades={trades} />
      <EliteAiPanel />
    </div>
  );
}

function AccountsPage({ selectedAccount, setSelectedAccount }) {
  return (
    <div className="grid gap-5">
      <ViewHeader
        eyebrow="Account management"
        title="Manage multiple live, demo, and prop trading accounts"
        action={<Button variant="primary"><Plus className="size-4" />Create account</Button>}
      />
      <section className="grid gap-4 lg:grid-cols-3">
        {accounts.map((account) => (
          <Card key={account.id} className={cn("p-4 transition hover:-translate-y-0.5", selectedAccount === account.id && "border-elite-cyan/50 shadow-glow")}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold">{account.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{account.broker}</p>
              </div>
              <Badge variant={account.status === "Connected" ? "success" : "warning"}>{account.status}</Badge>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <InfoCell label="Balance" value={formatCurrency(account.balance, true)} />
              <InfoCell label="Type" value={account.type} />
              <InfoCell label="Leverage" value={account.leverage} />
              <InfoCell label="Gain" value={`+${account.gain}%`} tone="success" />
              <InfoCell label="Drawdown" value={`${account.drawdown}%`} tone="danger" />
              <InfoCell label="Currency" value={account.currency} />
            </div>
            <Button variant="secondary" className="mt-4 w-full" onClick={() => setSelectedAccount(account.id)}>
              Switch account
            </Button>
          </Card>
        ))}
      </section>
    </div>
  );
}

function InfoCell({ label, value, tone }) {
  return (
    <div className="rounded-md border border-white/10 bg-black/20 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className={cn("mt-1 font-semibold text-white", tone === "success" && "text-elite-green", tone === "danger" && "text-elite-red")}>{value}</p>
    </div>
  );
}

function TradeSyncPage() {
  const [modal, setModal] = useState(null);
  return (
    <div className="grid gap-5">
      <ViewHeader eyebrow="Broker sync" title="Simulated sync architecture for MT4, MT5, Binance, and Bybit" />
      <section className="grid gap-4 lg:grid-cols-4">
        {syncConnectors.map((connector) => (
          <Card key={connector.id} className="p-4">
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-md border border-white/10 bg-white/[0.055]">
                {connector.status === "Needs API key" ? <WifiOff className="size-5 text-elite-red" /> : <Wifi className="size-5 text-elite-green" />}
              </span>
              <Badge variant={connector.status === "Connected" ? "success" : connector.status === "Syncing" ? "warning" : "danger"}>{connector.status}</Badge>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">{connector.name}</h3>
            <p className="mt-1 text-sm text-slate-400">Last import: {connector.lastImport}</p>
            <div className="mt-4 h-2 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-elite-cyan" style={{ width: `${connector.health}%` }} />
            </div>
            <p className="mt-2 text-xs text-slate-500">{connector.imported} trades imported</p>
            <Button variant="secondary" className="mt-4 w-full" onClick={() => setModal(connector)}>
              <KeyRound className="size-4" />
              API keys
            </Button>
          </Card>
        ))}
      </section>
      <Card className="p-4">
        <CardTitle>Import history</CardTitle>
        <div className="mt-4 grid gap-2">
          {syncConnectors.map((connector) => (
            <div key={connector.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-white/10 bg-black/20 p-3 text-sm">
              <span className="font-semibold text-white">{connector.name}</span>
              <span className="text-slate-400">{connector.imported} imported trades</span>
              <span className="text-slate-500">{connector.lastImport}</span>
            </div>
          ))}
        </div>
      </Card>
      <Dialog open={Boolean(modal)} onOpenChange={() => setModal(null)} title={modal ? `${modal.name} API management` : "API management"}>
        <div className="grid gap-4">
          <Input placeholder="API key" />
          <Input placeholder="API secret" type="password" />
          <div className="grid gap-2 md:grid-cols-2">
            <Button variant="secondary"><RefreshCw className="size-4" />Reconnect</Button>
            <Button variant="primary"><Shield className="size-4" />Save encrypted keys</Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

function LeaderboardPage() {
  return (
    <div className="grid gap-5">
      <ViewHeader eyebrow="Community" title="Public profiles, trader rankings, follow graph, comments, and social proof" />
      <section className="grid gap-4 lg:grid-cols-4">
        {leaderboard.map((trader) => (
          <Card key={trader.rank} className="p-4">
            <div className="flex items-center justify-between">
              <Badge variant="info">#{trader.rank}</Badge>
              <Button variant="ghost" size="sm"><Heart className="size-4" /></Button>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-md border border-elite-cyan/35 bg-elite-cyan/10 font-display font-semibold text-elite-cyan">{trader.avatar}</span>
              <div>
                <h3 className="font-display text-lg font-semibold">{trader.name}</h3>
                <p className="text-sm text-slate-500">{trader.handle}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <InfoCell label="Return" value={`+${trader.returnPct}%`} tone="success" />
              <InfoCell label="Win rate" value={`${trader.winRate}%`} />
              <InfoCell label="Followers" value={trader.followers.toLocaleString()} />
              <InfoCell label="Comments" value="128" />
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="primary" className="flex-1">Follow</Button>
              <Button variant="secondary" title="Comments"><MessageCircle className="size-4" /></Button>
              <Button variant="secondary" title="View profile"><Eye className="size-4" /></Button>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}

function AlertsPage() {
  return (
    <div className="grid gap-5">
      <ViewHeader eyebrow="Alerts system" title="Trade reminders, journal nudges, drawdown warnings, and streak tracking" action={<Button variant="primary"><Plus className="size-4" />New alert</Button>} />
      <section className="grid gap-4 lg:grid-cols-3">
        {notifications.map((item) => (
          <Card key={item.id} className="p-4">
            <div className="flex items-center justify-between">
              <Badge variant={item.severity === "success" ? "success" : item.severity === "warning" ? "warning" : "info"}>{item.type}</Badge>
              <span className="text-sm text-slate-500">{item.time}</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{item.body}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}

function SettingsPage({ theme, setTheme }) {
  return (
    <div className="grid gap-5">
      <ViewHeader eyebrow="Settings" title="Profile, theme, security, connected brokers, exports, and subscription controls" />
      <section className="grid gap-5 xl:grid-cols-2">
        <Card className="p-4">
          <CardTitle>Profile settings</CardTitle>
          <div className="mt-4 grid gap-3">
            <Input defaultValue="Elite Demo Trader" />
            <Input defaultValue="demo@elitetrades.app" />
            <Textarea defaultValue="London and New York session trader focused on clean risk." />
            <Button variant="primary">Save profile</Button>
          </div>
        </Card>
        <Card className="p-4">
          <CardTitle>Theme customization</CardTitle>
          <div className="mt-4 grid gap-3">
            <SegmentedControl value={theme} onChange={setTheme} items={[["dark", "Dark terminal"], ["light", "Light review"]]} />
            <div className="grid grid-cols-5 gap-2">
              {["#2ee8ff", "#21f59b", "#ff4f6a", "#ffcc66", "#9b7cff"].map((color) => (
                <button key={color} className="h-12 rounded-md border border-white/10" style={{ background: color }} title={color} />
              ))}
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <CardTitle>Security settings</CardTitle>
          <div className="mt-4 grid gap-3">
            <ToggleRow icon={Lock} title="Two-factor authentication" detail="Protect account and API key access." />
            <ToggleRow icon={Shield} title="JWT session rotation" detail="Refresh secure sessions automatically." />
            <ToggleRow icon={KeyRound} title="Encrypted broker keys" detail="Store keys through Supabase edge functions." />
          </div>
        </Card>
        <Card className="p-4">
          <CardTitle>Subscription management</CardTitle>
          <div className="mt-4 grid gap-3">
            <InfoCell label="Plan" value="Elite Pro" />
            <InfoCell label="Renewal" value="June 17, 2026" />
            <Button variant="secondary"><Download className="size-4" />Export all data</Button>
          </div>
        </Card>
      </section>
    </div>
  );
}

function ToggleRow({ icon: Icon, title, detail }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-white/10 bg-black/20 p-3">
      <div className="flex items-center gap-3">
        <Icon className="size-4 text-elite-cyan" />
        <div>
          <p className="font-semibold text-white">{title}</p>
          <p className="text-sm text-slate-500">{detail}</p>
        </div>
      </div>
      <label className="relative h-6 w-11 cursor-pointer rounded-full bg-elite-cyan/25 p-1">
        <input type="checkbox" className="peer sr-only" defaultChecked />
        <span className="block size-4 rounded-full bg-elite-cyan transition peer-checked:translate-x-5" />
      </label>
    </div>
  );
}

function CalculatorsPage() {
  const [balance, setBalance] = useState(50000);
  const [risk, setRisk] = useState(1);
  const [stop, setStop] = useState(24);
  const riskAmount = balance * (risk / 100);
  const positionSize = stop ? riskAmount / stop : 0;
  return (
    <div className="grid gap-5">
      <ViewHeader eyebrow="Calculators" title="Position sizing, risk-reward, drawdown limits, and account growth planning" />
      <Card className="p-4">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="grid gap-2 text-sm text-slate-400">Balance<Input type="number" value={balance} onChange={(event) => setBalance(Number(event.target.value))} /></label>
          <label className="grid gap-2 text-sm text-slate-400">Risk %<Input type="number" value={risk} onChange={(event) => setRisk(Number(event.target.value))} /></label>
          <label className="grid gap-2 text-sm text-slate-400">Stop distance<Input type="number" value={stop} onChange={(event) => setStop(Number(event.target.value))} /></label>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <StatStrip title="Risk amount" value={formatCurrency(riskAmount, true)} label="Maximum planned loss" tone="danger" />
          <StatStrip title="Position size" value={positionSize.toFixed(2)} label="Units per stop distance" tone="info" />
          <StatStrip title="2R target" value={formatCurrency(riskAmount * 2, true)} label="Planned reward" tone="success" />
        </div>
      </Card>
    </div>
  );
}

function CommandDialog({ open, onOpenChange, setActiveView }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="Command search" className="max-w-2xl">
      <div className="grid gap-3">
        <Input autoFocus placeholder="Type a destination or shortcut" />
        <div className="grid gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} className="flex items-center gap-3 rounded-md border border-white/10 bg-black/20 p-3 text-left text-sm transition hover:border-elite-cyan/40" onClick={() => { setActiveView(item.id); onOpenChange(false); }}>
                <Icon className="size-4 text-elite-cyan" />
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="rounded-md border border-white/10 bg-white/[0.035] p-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Keyboard shortcuts</p>
          <div className="mt-3 grid gap-2">
            {keyboardShortcuts.map((shortcut) => (
              <div key={shortcut.keys} className="flex items-center justify-between text-sm">
                <span className="text-slate-400">{shortcut.action}</span>
                <kbd className="rounded border border-white/10 bg-black/30 px-2 py-1 text-xs text-slate-300">{shortcut.keys}</kbd>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
}
