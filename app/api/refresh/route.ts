import { NextResponse } from "next/server";
import { getIntelItems } from "@/lib/intel";

export const dynamic = "force-dynamic";
// Vercel Hobby functions: default 10s, max 60s. Keep total work well under that.
export const maxDuration = 60;

const TIMEOUT_MS = 5000;
const CONCURRENCY = 6;

interface ReachResult {
  id: string;
  merchant: string;
  url: string;
  reachable: boolean;
  status: number | null;
  error?: string;
}

async function checkOne(url: string): Promise<{ reachable: boolean; status: number | null; error?: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "nat-vps-intel-refresh/0.1" },
    });
    // Some small hosts reject HEAD; fall back to GET once.
    if (res.status === 405 || res.status === 501) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: { "user-agent": "nat-vps-intel-refresh/0.1" },
      });
    }
    return { reachable: res.status < 500, status: res.status };
  } catch (err) {
    return {
      reachable: false,
      status: null,
      error: err instanceof Error ? err.name : "fetch_failed",
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const checkedAt = new Date().toISOString();
  const targets = getIntelItems().filter((i) => i.isBenchmark);

  const results: ReachResult[] = [];
  for (let i = 0; i < targets.length; i += CONCURRENCY) {
    const batch = targets.slice(i, i + CONCURRENCY);
    const batchResults = await Promise.all(
      batch.map(async (item) => {
        const r = await checkOne(item.url);
        return { id: item.id, merchant: item.merchant, url: item.url, ...r } satisfies ReachResult;
      }),
    );
    results.push(...batchResults);
  }

  return NextResponse.json({
    ok: true,
    checkedAt,
    note: "v1: seed data static; refresh fetches merchant homepages and reports reachability only",
    checked: results.length,
    reachable: results.filter((r) => r.reachable).length,
    results,
  });
}
