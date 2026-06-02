export const accounts = [
  {
    id: "acc-prop-1",
    name: "Apex Funded 200K",
    broker: "MT5 Bridge",
    type: "Live Prop",
    balance: 184250,
    leverage: "1:50",
    gain: 12.8,
    drawdown: 3.6,
    status: "Connected",
    currency: "USD"
  },
  {
    id: "acc-binance-1",
    name: "Crypto Alpha",
    broker: "Binance",
    type: "Live",
    balance: 48720,
    leverage: "Cross",
    gain: 6.4,
    drawdown: 5.1,
    status: "Syncing",
    currency: "USD"
  },
  {
    id: "acc-demo-1",
    name: "London Session Lab",
    broker: "MT4 Demo",
    type: "Demo",
    balance: 102400,
    leverage: "1:100",
    gain: 18.2,
    drawdown: 2.4,
    status: "Connected",
    currency: "USD"
  }
];

export const strategies = [
  { name: "ICT Silver Bullet", color: "#2ee8ff" },
  { name: "Liquidity Sweep", color: "#21f59b" },
  { name: "Opening Range", color: "#ffcc66" },
  { name: "Trend Continuation", color: "#9b7cff" },
  { name: "Mean Reversion", color: "#ff4f6a" }
];

export const syncConnectors = [
  { id: "mt4", name: "MT4", status: "Connected", lastImport: "2026-05-16 21:45", imported: 328, health: 98 },
  { id: "mt5", name: "MT5", status: "Connected", lastImport: "2026-05-17 07:30", imported: 214, health: 94 },
  { id: "binance", name: "Binance", status: "Syncing", lastImport: "2026-05-17 09:12", imported: 86, health: 76 },
  { id: "bybit", name: "Bybit", status: "Needs API key", lastImport: "2026-05-10 18:20", imported: 41, health: 38 }
];

export const notifications = [
  { id: "n1", type: "Drawdown", title: "Drawdown guard armed", body: "Stop trading if daily loss reaches -$2,000.", severity: "warning", time: "09:15" },
  { id: "n2", type: "Journal", title: "Daily review due", body: "3 trades still need screenshots and notes.", severity: "info", time: "12:00" },
  { id: "n3", type: "Streak", title: "Consistency streak", body: "You have closed 5 disciplined days in a row.", severity: "success", time: "18:30" }
];

export const leaderboard = [
  { rank: 1, name: "Ari Quant", handle: "@ariq", returnPct: 42.8, winRate: 71, followers: 18200, avatar: "AQ" },
  { rank: 2, name: "Maya FX", handle: "@mayafx", returnPct: 39.4, winRate: 68, followers: 14100, avatar: "MF" },
  { rank: 3, name: "Noah Scalps", handle: "@nscalps", returnPct: 34.9, winRate: 64, followers: 11900, avatar: "NS" },
  { rank: 4, name: "Elite Demo", handle: "@elitetrades", returnPct: 31.2, winRate: 66, followers: 9800, avatar: "ET" }
];

export const trades = [
  {
    id: "T-1042",
    accountId: "acc-prop-1",
    symbol: "NAS100",
    side: "Buy",
    entry: 18521.4,
    exit: 18592.2,
    stopLoss: 18488.0,
    takeProfit: 18610.0,
    lotSize: 3.2,
    fees: 18,
    openTime: "2026-05-01T08:32:00",
    closeTime: "2026-05-01T10:05:00",
    pnl: 1245,
    strategy: "Liquidity Sweep",
    mood: "Focused",
    session: "London",
    volume: 59268,
    screenshot: "Breakout reclaim",
    notes: "Waited for sweep and displacement before entry.",
    mistake: "Scaled out a little early."
  },
  {
    id: "T-1043",
    accountId: "acc-prop-1",
    symbol: "XAUUSD",
    side: "Sell",
    entry: 2387.6,
    exit: 2378.1,
    stopLoss: 2392.4,
    takeProfit: 2372.0,
    lotSize: 2.5,
    fees: 12,
    openTime: "2026-05-01T13:10:00",
    closeTime: "2026-05-01T14:02:00",
    pnl: 870,
    strategy: "ICT Silver Bullet",
    mood: "Calm",
    session: "New York",
    volume: 59690,
    screenshot: "FVG entry",
    notes: "Clean continuation after news impulse.",
    mistake: "None"
  },
  {
    id: "T-1044",
    accountId: "acc-prop-1",
    symbol: "EURUSD",
    side: "Buy",
    entry: 1.0832,
    exit: 1.0818,
    stopLoss: 1.0816,
    takeProfit: 1.0875,
    lotSize: 4.0,
    fees: 8,
    openTime: "2026-05-04T09:22:00",
    closeTime: "2026-05-04T09:58:00",
    pnl: -560,
    strategy: "Opening Range",
    mood: "Impatient",
    session: "London",
    volume: 43328,
    screenshot: "Failed ORB",
    notes: "Entered before range confirmation.",
    mistake: "Chased the first candle."
  },
  {
    id: "T-1045",
    accountId: "acc-binance-1",
    symbol: "BTCUSDT",
    side: "Buy",
    entry: 64120,
    exit: 65340,
    stopLoss: 63580,
    takeProfit: 66000,
    lotSize: 0.42,
    fees: 24,
    openTime: "2026-05-05T15:15:00",
    closeTime: "2026-05-05T22:40:00",
    pnl: 1380,
    strategy: "Trend Continuation",
    mood: "Patient",
    session: "New York",
    volume: 27464,
    screenshot: "Daily trend continuation",
    notes: "Held through consolidation and obeyed stop.",
    mistake: "None"
  },
  {
    id: "T-1046",
    accountId: "acc-prop-1",
    symbol: "US30",
    side: "Sell",
    entry: 39210,
    exit: 39112,
    stopLoss: 39258,
    takeProfit: 39080,
    lotSize: 2.0,
    fees: 14,
    openTime: "2026-05-06T14:05:00",
    closeTime: "2026-05-06T15:12:00",
    pnl: 980,
    strategy: "Liquidity Sweep",
    mood: "Focused",
    session: "New York",
    volume: 78420,
    screenshot: "NY sweep reversal",
    notes: "Best execution of the week.",
    mistake: "None"
  },
  {
    id: "T-1047",
    accountId: "acc-prop-1",
    symbol: "GBPJPY",
    side: "Buy",
    entry: 194.22,
    exit: 193.86,
    stopLoss: 193.82,
    takeProfit: 194.95,
    lotSize: 3.5,
    fees: 9,
    openTime: "2026-05-07T07:48:00",
    closeTime: "2026-05-07T08:30:00",
    pnl: -430,
    strategy: "Mean Reversion",
    mood: "Frustrated",
    session: "London",
    volume: 67977,
    screenshot: "Early reversal attempt",
    notes: "Tried to catch reversal before structure broke.",
    mistake: "Counter-trend entry."
  },
  {
    id: "T-1048",
    accountId: "acc-demo-1",
    symbol: "XAUUSD",
    side: "Buy",
    entry: 2368.2,
    exit: 2382.9,
    stopLoss: 2362.5,
    takeProfit: 2385.0,
    lotSize: 1.8,
    fees: 10,
    openTime: "2026-05-08T08:10:00",
    closeTime: "2026-05-08T11:35:00",
    pnl: 1490,
    strategy: "ICT Silver Bullet",
    mood: "Disciplined",
    session: "London",
    volume: 42628,
    screenshot: "London continuation",
    notes: "Only A+ setup taken.",
    mistake: "None"
  },
  {
    id: "T-1049",
    accountId: "acc-prop-1",
    symbol: "NAS100",
    side: "Sell",
    entry: 18715.0,
    exit: 18622.8,
    stopLoss: 18760.0,
    takeProfit: 18590.0,
    lotSize: 2.8,
    fees: 17,
    openTime: "2026-05-11T13:55:00",
    closeTime: "2026-05-11T15:08:00",
    pnl: 1555,
    strategy: "Opening Range",
    mood: "Calm",
    session: "New York",
    volume: 52402,
    screenshot: "NY open breakdown",
    notes: "Great patience into the open.",
    mistake: "None"
  },
  {
    id: "T-1050",
    accountId: "acc-prop-1",
    symbol: "EURUSD",
    side: "Sell",
    entry: 1.0911,
    exit: 1.0930,
    stopLoss: 1.0932,
    takeProfit: 1.0868,
    lotSize: 4.2,
    fees: 8,
    openTime: "2026-05-12T10:10:00",
    closeTime: "2026-05-12T10:44:00",
    pnl: -798,
    strategy: "Liquidity Sweep",
    mood: "Rushed",
    session: "London",
    volume: 45826,
    screenshot: "Invalid sweep",
    notes: "Liquidity was not fully taken.",
    mistake: "Pre-empted confirmation."
  },
  {
    id: "T-1051",
    accountId: "acc-binance-1",
    symbol: "ETHUSDT",
    side: "Buy",
    entry: 3120,
    exit: 3188,
    stopLoss: 3076,
    takeProfit: 3225,
    lotSize: 8.4,
    fees: 32,
    openTime: "2026-05-13T17:20:00",
    closeTime: "2026-05-14T02:05:00",
    pnl: 1185,
    strategy: "Trend Continuation",
    mood: "Patient",
    session: "Asia",
    volume: 26208,
    screenshot: "ETH swing",
    notes: "Clean daily trend continuation.",
    mistake: "None"
  },
  {
    id: "T-1052",
    accountId: "acc-prop-1",
    symbol: "XAUUSD",
    side: "Sell",
    entry: 2410.8,
    exit: 2395.4,
    stopLoss: 2417.0,
    takeProfit: 2392.0,
    lotSize: 2.1,
    fees: 11,
    openTime: "2026-05-14T13:35:00",
    closeTime: "2026-05-14T15:55:00",
    pnl: 1620,
    strategy: "ICT Silver Bullet",
    mood: "Focused",
    session: "New York",
    volume: 50627,
    screenshot: "Gold news fade",
    notes: "Waited for impulse exhaustion.",
    mistake: "None"
  },
  {
    id: "T-1053",
    accountId: "acc-prop-1",
    symbol: "US30",
    side: "Buy",
    entry: 39510,
    exit: 39420,
    stopLoss: 39418,
    takeProfit: 39640,
    lotSize: 1.7,
    fees: 13,
    openTime: "2026-05-15T14:15:00",
    closeTime: "2026-05-15T14:51:00",
    pnl: -720,
    strategy: "Opening Range",
    mood: "Frustrated",
    session: "New York",
    volume: 67167,
    screenshot: "Failed retest",
    notes: "Trade after two wins had poor discipline.",
    mistake: "Revenge risk after streak."
  },
  {
    id: "T-1054",
    accountId: "acc-prop-1",
    symbol: "NAS100",
    side: "Buy",
    entry: 18842.5,
    exit: 18916.0,
    stopLoss: 18802.0,
    takeProfit: 18930.0,
    lotSize: 3.0,
    fees: 18,
    openTime: "2026-05-18T08:42:00",
    closeTime: "2026-05-18T10:15:00",
    pnl: 1288,
    strategy: "Liquidity Sweep",
    mood: "Disciplined",
    session: "London",
    volume: 56528,
    screenshot: "Clean sweep",
    notes: "Entry, stop, and partials were planned.",
    mistake: "None"
  },
  {
    id: "T-1055",
    accountId: "acc-prop-1",
    symbol: "GBPUSD",
    side: "Sell",
    entry: 1.2732,
    exit: 1.2764,
    stopLoss: 1.2760,
    takeProfit: 1.2675,
    lotSize: 3.8,
    fees: 7,
    openTime: "2026-05-19T09:20:00",
    closeTime: "2026-05-19T09:48:00",
    pnl: -912,
    strategy: "Mean Reversion",
    mood: "Anxious",
    session: "London",
    volume: 48382,
    screenshot: "Premature fade",
    notes: "Ignored higher timeframe trend.",
    mistake: "Faded strength."
  },
  {
    id: "T-1056",
    accountId: "acc-prop-1",
    symbol: "XAUUSD",
    side: "Buy",
    entry: 2402.5,
    exit: 2414.1,
    stopLoss: 2397.3,
    takeProfit: 2418.0,
    lotSize: 2.0,
    fees: 11,
    openTime: "2026-05-20T07:55:00",
    closeTime: "2026-05-20T09:21:00",
    pnl: 1160,
    strategy: "ICT Silver Bullet",
    mood: "Calm",
    session: "London",
    volume: 48050,
    screenshot: "FVG continuation",
    notes: "Strong plan execution.",
    mistake: "None"
  },
  {
    id: "T-1057",
    accountId: "acc-binance-1",
    symbol: "SOLUSDT",
    side: "Sell",
    entry: 168.4,
    exit: 163.8,
    stopLoss: 171.2,
    takeProfit: 161.0,
    lotSize: 92,
    fees: 29,
    openTime: "2026-05-21T16:05:00",
    closeTime: "2026-05-21T20:18:00",
    pnl: 1420,
    strategy: "Trend Continuation",
    mood: "Patient",
    session: "New York",
    volume: 15492,
    screenshot: "SOL breakdown",
    notes: "Let the trade breathe.",
    mistake: "None"
  },
  {
    id: "T-1058",
    accountId: "acc-prop-1",
    symbol: "NAS100",
    side: "Sell",
    entry: 19010,
    exit: 18978,
    stopLoss: 19042,
    takeProfit: 18905,
    lotSize: 2.4,
    fees: 16,
    openTime: "2026-05-22T13:45:00",
    closeTime: "2026-05-22T14:24:00",
    pnl: 610,
    strategy: "Opening Range",
    mood: "Focused",
    session: "New York",
    volume: 45624,
    screenshot: "Open rejection",
    notes: "Took only first target because volume slowed.",
    mistake: "None"
  },
  {
    id: "T-1059",
    accountId: "acc-prop-1",
    symbol: "EURJPY",
    side: "Buy",
    entry: 169.18,
    exit: 168.88,
    stopLoss: 168.90,
    takeProfit: 169.82,
    lotSize: 3.1,
    fees: 9,
    openTime: "2026-05-25T08:05:00",
    closeTime: "2026-05-25T08:41:00",
    pnl: -540,
    strategy: "Mean Reversion",
    mood: "Impatient",
    session: "London",
    volume: 52446,
    screenshot: "Weak reversal",
    notes: "Took a B setup after missing the A setup.",
    mistake: "FOMO"
  },
  {
    id: "T-1060",
    accountId: "acc-prop-1",
    symbol: "US30",
    side: "Sell",
    entry: 39740,
    exit: 39590,
    stopLoss: 39812,
    takeProfit: 39520,
    lotSize: 1.9,
    fees: 12,
    openTime: "2026-05-26T14:00:00",
    closeTime: "2026-05-26T15:35:00",
    pnl: 1320,
    strategy: "Liquidity Sweep",
    mood: "Disciplined",
    session: "New York",
    volume: 75506,
    screenshot: "Sweep to sellside",
    notes: "Excellent stop placement.",
    mistake: "None"
  }
];

export const journalEntries = [
  {
    id: "J-501",
    date: "2026-05-12",
    title: "Pre-empted confirmation",
    body: "Loss came from anticipating the sweep. Need candle close plus displacement before trigger.",
    mood: "Rushed",
    tags: ["discipline", "confirmation"]
  },
  {
    id: "J-502",
    date: "2026-05-15",
    title: "Streak pressure",
    body: "After a run of winners, risk tolerance increased. Cap risk after 3 green days.",
    mood: "Frustrated",
    tags: ["psychology", "risk"]
  },
  {
    id: "J-503",
    date: "2026-05-20",
    title: "A+ execution",
    body: "Best behavior: alert, plan, wait, execute, document. Repeat this sequence.",
    mood: "Calm",
    tags: ["process", "edge"]
  }
];

export function formatCurrency(value, compact = false) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: compact ? 0 : 2,
    notation: compact && Math.abs(value) >= 100000 ? "compact" : "standard"
  }).format(value);
}

export function formatPercent(value) {
  return `${Number(value).toFixed(1)}%`;
}

export function dateKey(value) {
  return value.slice(0, 10);
}

export function minutesBetween(openTime, closeTime) {
  const diff = new Date(closeTime).getTime() - new Date(openTime).getTime();
  return Math.max(1, Math.round(diff / 60000));
}

export function riskReward(trade) {
  const risk = Math.abs(trade.entry - trade.stopLoss);
  const reward = Math.abs(trade.takeProfit - trade.entry);
  if (!risk) return 0;
  return reward / risk;
}

export function getDailyStats(sourceTrades = trades) {
  const grouped = new Map();
  sourceTrades.forEach((trade) => {
    const key = dateKey(trade.closeTime);
    const current = grouped.get(key) || {
      date: key,
      pnl: 0,
      trades: [],
      count: 0,
      wins: 0,
      losses: 0,
      volume: 0,
      bestTrade: null,
      worstTrade: null
    };
    current.pnl += trade.pnl;
    current.count += 1;
    current.volume += trade.volume;
    current.trades.push(trade);
    if (trade.pnl > 0) current.wins += 1;
    if (trade.pnl < 0) current.losses += 1;
    if (!current.bestTrade || trade.pnl > current.bestTrade.pnl) current.bestTrade = trade;
    if (!current.worstTrade || trade.pnl < current.worstTrade.pnl) current.worstTrade = trade;
    grouped.set(key, current);
  });

  return Array.from(grouped.values()).map((day) => ({
    ...day,
    winRate: day.count ? (day.wins / day.count) * 100 : 0
  }));
}

export function getMetrics(sourceTrades = trades) {
  const count = sourceTrades.length;
  const wins = sourceTrades.filter((trade) => trade.pnl > 0);
  const losses = sourceTrades.filter((trade) => trade.pnl < 0);
  const net = sourceTrades.reduce((sum, trade) => sum + trade.pnl, 0);
  const grossWin = wins.reduce((sum, trade) => sum + trade.pnl, 0);
  const grossLoss = Math.abs(losses.reduce((sum, trade) => sum + trade.pnl, 0));
  const durations = sourceTrades.map((trade) => minutesBetween(trade.openTime, trade.closeTime));
  const equity = buildEquityCurve(sourceTrades);
  const drawdown = buildDrawdownSeries(equity);
  const maxDrawdown = drawdown.reduce((max, item) => Math.min(max, item.drawdown), 0);
  const streaks = getStreakStats(sourceTrades);
  const bestTrade = sourceTrades.reduce((best, trade) => (trade.pnl > best.pnl ? trade : best), sourceTrades[0]);
  const worstTrade = sourceTrades.reduce((worst, trade) => (trade.pnl < worst.pnl ? trade : worst), sourceTrades[0]);

  return {
    net,
    count,
    winRate: count ? (wins.length / count) * 100 : 0,
    profitFactor: grossLoss ? grossWin / grossLoss : grossWin,
    expectancy: count ? net / count : 0,
    maxDrawdown,
    currentBalance: 50000 + net,
    tradeCount: count,
    winLossStreak: `${streaks.currentWinningStreak}W / ${streaks.currentLosingStreak}L`,
    bestTrade,
    worstTrade,
    avgHoldTime: durations.length ? Math.round(durations.reduce((sum, item) => sum + item, 0) / durations.length) : 0,
    streaks
  };
}

export function buildEquityCurve(sourceTrades = trades) {
  let equity = 50000;
  return [...sourceTrades]
    .sort((a, b) => new Date(a.closeTime) - new Date(b.closeTime))
    .map((trade) => {
      equity += trade.pnl;
      return {
        date: dateKey(trade.closeTime),
        equity,
        pnl: trade.pnl
      };
    });
}

export function buildDrawdownSeries(equityCurve = buildEquityCurve()) {
  let peak = equityCurve[0]?.equity || 50000;
  return equityCurve.map((point) => {
    peak = Math.max(peak, point.equity);
    return {
      date: point.date,
      drawdown: point.equity - peak,
      drawdownPct: ((point.equity - peak) / peak) * 100
    };
  });
}

export function getStreakStats(sourceTrades = trades) {
  const days = getDailyStats(sourceTrades).sort((a, b) => a.date.localeCompare(b.date));
  let currentWinningStreak = 0;
  let currentLosingStreak = 0;
  let longestWinningStreak = 0;
  let longestLosingStreak = 0;
  let tempWin = 0;
  let tempLoss = 0;

  days.forEach((day) => {
    if (day.pnl > 0) {
      tempWin += 1;
      tempLoss = 0;
    } else if (day.pnl < 0) {
      tempLoss += 1;
      tempWin = 0;
    } else {
      tempWin = 0;
      tempLoss = 0;
    }
    longestWinningStreak = Math.max(longestWinningStreak, tempWin);
    longestLosingStreak = Math.max(longestLosingStreak, tempLoss);
  });

  const last = days[days.length - 1];
  if (last?.pnl > 0) currentWinningStreak = tempWin;
  if (last?.pnl < 0) currentLosingStreak = tempLoss;

  return {
    currentWinningStreak,
    longestWinningStreak,
    currentLosingStreak,
    longestLosingStreak,
    consistencyScore: 84
  };
}

export function calendarDays(year, month, sourceTrades = trades) {
  const daily = new Map(getDailyStats(sourceTrades).map((day) => [day.date, day]));
  const firstDay = new Date(year, month, 1);
  const start = new Date(firstDay);
  start.setDate(firstDay.getDate() - firstDay.getDay());
  const days = [];
  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
    days.push({
      key,
      date,
      inMonth: date.getMonth() === month,
      stats: daily.get(key) || null
    });
  }
  return days;
}

export function monthlyOverview(sourceTrades = trades) {
  const buckets = new Map();
  sourceTrades.forEach((trade) => {
    const month = dateKey(trade.closeTime).slice(0, 7);
    const current = buckets.get(month) || { month, pnl: 0, trades: 0, wins: 0 };
    current.pnl += trade.pnl;
    current.trades += 1;
    if (trade.pnl > 0) current.wins += 1;
    buckets.set(month, current);
  });
  return Array.from(buckets.values()).map((bucket) => ({
    ...bucket,
    winRate: bucket.trades ? Math.round((bucket.wins / bucket.trades) * 100) : 0
  }));
}

export function aggregateBy(sourceTrades, keyGetter, label = "name") {
  const map = new Map();
  sourceTrades.forEach((trade) => {
    const key = keyGetter(trade);
    const current = map.get(key) || { [label]: key, pnl: 0, trades: 0, wins: 0 };
    current.pnl += trade.pnl;
    current.trades += 1;
    if (trade.pnl > 0) current.wins += 1;
    map.set(key, current);
  });
  return Array.from(map.values()).map((item) => ({
    ...item,
    winRate: item.trades ? Math.round((item.wins / item.trades) * 100) : 0
  }));
}

export function weekdayPerformance(sourceTrades = trades) {
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return aggregateBy(sourceTrades, (trade) => names[new Date(trade.closeTime).getDay()], "weekday")
    .sort((a, b) => names.indexOf(a.weekday) - names.indexOf(b.weekday));
}

export function strategyPerformance(sourceTrades = trades) {
  return aggregateBy(sourceTrades, (trade) => trade.strategy);
}

export function sessionPerformance(sourceTrades = trades) {
  return aggregateBy(sourceTrades, (trade) => trade.session, "session");
}

export function tradeDistribution(sourceTrades = trades) {
  const ranges = [
    { name: "< -$750", min: -Infinity, max: -750 },
    { name: "-$750 to $0", min: -750, max: 0 },
    { name: "$0 to $750", min: 0, max: 750 },
    { name: "$750 to $1.5K", min: 750, max: 1500 },
    { name: "> $1.5K", min: 1500, max: Infinity }
  ];
  return ranges.map((range) => ({
    ...range,
    trades: sourceTrades.filter((trade) => trade.pnl >= range.min && trade.pnl < range.max).length
  }));
}

export function yearlyHeatmap(year = 2026) {
  const days = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const day = new Date(d);
    const monthWave = Math.sin((day.getMonth() + 1) * 1.7);
    const dayWave = Math.cos(day.getDate() * 0.83);
    const weekdayBias = day.getDay() === 2 ? 420 : day.getDay() === 5 ? -180 : 0;
    const active = day.getDay() !== 0 && day.getDay() !== 6 && (day.getDate() + day.getMonth()) % 3 !== 0;
    const pnl = active ? Math.round((monthWave + dayWave) * 360 + weekdayBias) : 0;
    days.push({
      date: [
        day.getFullYear(),
        String(day.getMonth() + 1).padStart(2, "0"),
        String(day.getDate()).padStart(2, "0")
      ].join("-"),
      pnl
    });
  }
  return days;
}

export const aiInsights = [
  "You perform best on Tuesdays, with a 76% win rate and the strongest expectancy.",
  "Losses increase after 3 consecutive wins. Reduce size by 30% after streak highs.",
  "London session trades outperform New York by 18% on risk-adjusted return.",
  "Impatient and rushed mood tags correlate with 71% of losing trades.",
  "Liquidity Sweep is your most consistent strategy across the last 20 trades."
];

export const keyboardShortcuts = [
  { keys: "G then C", action: "Open calendar" },
  { keys: "G then J", action: "Open journal" },
  { keys: "N", action: "Add trade" },
  { keys: "/", action: "Focus search" },
  { keys: "Esc", action: "Close modal" }
];
