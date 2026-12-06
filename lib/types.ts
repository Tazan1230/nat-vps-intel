export type KwValue = "是" | "否" | "待核";

export interface KwDetail {
  vps: KwValue;
  nat: KwValue;
  hk: KwValue;
  portForward: KwValue;
  freeTrial: KwValue;
}

export interface CommunitySource {
  name: string;
  url: string;
}

export type SourceType =
  | "商家官网"
  | "官方频道"
  | "社区首发"
  | "情报站整理"
  | "仅线索";

export type VerifyStatus = "官网已核验" | "待核" | "仅线索";
export type NicheRating = "S" | "A" | "B" | "C" | "未评级";
export type ReputationRating = "好评较高" | "中" | "差" | "未核实";
export type CommunityHeat = "高" | "中" | "低" | "未核实";
export type DeliveryTier = "正式推送" | "线索池";
export type Region = "HK" | "国内" | "其他";
export type Category = "vps-nat" | "vcc" | "ai-relay";

export const CATEGORY_LABELS: Record<Category, string> = {
  "vps-nat": "VPS / NAT",
  vcc: "VCC 虚拟卡",
  "ai-relay": "AI 中转站",
};

export interface IntelItem {
  id: string;
  merchant: string;
  url: string;
  sourceType: SourceType;
  verifyStatus: VerifyStatus;
  nicheRating: NicheRating;
  priceText: string;
  priceMonthlyCny: number | null;
  portsText: string;
  kwDetail: KwDetail;
  reputationRating: ReputationRating;
  reputationNote: string;
  communityHeat: CommunityHeat;
  communitySources: CommunitySource[];
  latestDiscussionDate: string | null; // ISO date (YYYY-MM-DD) or null
  trafficStatus: "未核实";
  adsStatus: "未核实";
  riskNote: string;
  isBenchmark: boolean;
  region: Region;
  category: Category;
  offerText: string;
}

/**
 * Delivery tier is computed, never hardcoded in seed data.
 * 正式推送 requires ALL of:
 *  - nicheRating S or A (benchmarked vs vps.soy)
 *  - reputationRating = 好评较高
 *  - communityHeat = 高
 *  - latestDiscussionDate within 90 days of `now`
 *  - verifyStatus = 官网已核验
 * Otherwise the item stays in 线索池.
 */
export function computeTier(item: IntelItem, now: Date = new Date()): DeliveryTier {
  if (item.nicheRating !== "S" && item.nicheRating !== "A") return "线索池";
  if (item.reputationRating !== "好评较高") return "线索池";
  if (item.communityHeat !== "高") return "线索池";
  if (item.verifyStatus !== "官网已核验") return "线索池";
  if (!item.latestDiscussionDate) return "线索池";
  const discussed = new Date(item.latestDiscussionDate + "T00:00:00Z");
  if (Number.isNaN(discussed.getTime())) return "线索池";
  const ageMs = now.getTime() - discussed.getTime();
  const ninetyDaysMs = 90 * 24 * 60 * 60 * 1000;
  if (ageMs < 0 || ageMs > ninetyDaysMs) return "线索池";
  return "正式推送";
}

export interface IntelStats {
  total: number;
  benchmark: number;
  qualified: number;
  leadPool: number;
}

export function computeStats(items: IntelItem[], now: Date = new Date()): IntelStats {
  let benchmark = 0;
  let qualified = 0;
  for (const item of items) {
    if (item.isBenchmark) benchmark += 1;
    if (computeTier(item, now) === "正式推送") qualified += 1;
  }
  return {
    total: items.length,
    benchmark,
    qualified,
    leadPool: items.length - qualified,
  };
}
