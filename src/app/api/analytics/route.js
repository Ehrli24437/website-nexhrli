import { NextResponse } from "next/server";
import {
  buildDrawdownSeries,
  buildEquityCurve,
  getDailyStats,
  getMetrics,
  sessionPerformance,
  strategyPerformance,
  tradeDistribution,
  trades,
  weekdayPerformance
} from "@/lib/trading-data";

export async function GET() {
  const equity = buildEquityCurve(trades);
  return NextResponse.json({
    source: "mock",
    metrics: getMetrics(trades),
    equity,
    drawdown: buildDrawdownSeries(equity),
    daily: getDailyStats(trades),
    weekday: weekdayPerformance(trades),
    strategy: strategyPerformance(trades),
    session: sessionPerformance(trades),
    distribution: tradeDistribution(trades),
    insights: [
      "Most losses occur when mood is tagged Rushed or Impatient.",
      "London session has the strongest risk-adjusted expectancy.",
      "Risk increases after consecutive winning days. Use a post-streak size cap."
    ]
  });
}
