import { NextResponse } from "next/server";
import { syncConnectors } from "@/lib/trading-data";

export async function GET() {
  return NextResponse.json({
    source: "mock",
    connectors: syncConnectors,
    architecture: {
      ingestion: "Broker API or bridge adapter",
      queue: "Supabase edge function or serverless job",
      normalization: "Map broker executions into the trades table",
      reconciliation: "Idempotent import keyed by broker_trade_id",
      secrets: "Store broker keys in encrypted vault tables"
    }
  });
}

export async function POST(request) {
  const body = await request.json();
  if (!body.connectorId) {
    return NextResponse.json({ error: "connectorId is required" }, { status: 400 });
  }

  return NextResponse.json({
    source: "mock",
    status: "queued",
    importId: `import-${Date.now()}`,
    connectorId: body.connectorId
  }, { status: 202 });
}
