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

/**
 * Evidence for the three-gate acceptance rule. Each list holds checkable
 * source links; empty lists mean that gate has no evidence yet.
 *  - offSiteReviews: 站外用户测评 (real user reviews, NOT third-party marketing bloggers)
 *  - reputationDiscussions: 站内用户口碑讨论 (in-community reputation discussions)
 *  - dataSources: 真实数据来源 (real data sources backing price/offer claims)
 */
export interface GateEvidence {
  offSiteReviews: CommunitySource[];
  reputationDiscussions: CommunitySource[];
  dataSources: CommunitySource[];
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
  gateEvidence: GateEvidence;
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

export type CorroborationLevel = "多方应证" | "单源核验" | "未应证";

/**
 * Corroboration level is computed, never stored in seed data.
 *  - 多方应证: official site verified AND at least one community source
 *  - 单源核验: official site verified, no community source yet
 *  - 未应证: anything else (pending / lead only)
 */
export function computeCorroboration(item: IntelItem): CorroborationLevel {
  if (item.verifyStatus !== "官网已核验") return "未应证";
  return item.communitySources.length >= 1 ? "多方应证" : "单源核验";
}

/** Sort rank for corroboration: lower sorts first. */
export const CORROBORATION_RANK: Record<CorroborationLevel, number> = {
  "多方应证": 0,
  "单源核验": 1,
  "未应证": 2,
};

export const FRESHNESS_DISCARD_DAYS = 60;

/**
 * Freshness discard rule: an item whose latest community discussion date is
 * known and older than 60 days is discarded from the listing entirely.
 * Unknown (null) dates are kept and sorted to the back instead.
 */
export function isExpired(item: IntelItem, now: Date = new Date()): boolean {
  if (!item.latestDiscussionDate) return false;
  const discussed = new Date(item.latestDiscussionDate + "T00:00:00Z");
  if (Number.isNaN(discussed.getTime())) return false;
  const ageMs = now.getTime() - discussed.getTime();
  return ageMs > FRESHNESS_DISCARD_DAYS * 24 * 60 * 60 * 1000;
}

/**
 * Recommended sort (default):
 *  1. 正式推送 tier before 线索池
 *  2. corroboration: 多方应证 > 单源核验 > 未应证
 *  3. latestDiscussionDate descending, null last
 *  4. price ascending, null last
 */
export function compareRecommended(a: IntelItem, b: IntelItem, now: Date = new Date()): number {
  const tierRank = (item: IntelItem) => (computeTier(item, now) === "正式推送" ? 0 : 1);
  const byTier = tierRank(a) - tierRank(b);
  if (byTier !== 0) return byTier;

  const byCorroboration =
    CORROBORATION_RANK[computeCorroboration(a)] - CORROBORATION_RANK[computeCorroboration(b)];
  if (byCorroboration !== 0) return byCorroboration;

  if (a.latestDiscussionDate && b.latestDiscussionDate) {
    const byDate = b.latestDiscussionDate.localeCompare(a.latestDiscussionDate);
    if (byDate !== 0) return byDate;
  } else if (a.latestDiscussionDate) {
    return -1;
  } else if (b.latestDiscussionDate) {
    return 1;
  }

  if (a.priceMonthlyCny === null && b.priceMonthlyCny === null) return 0;
  if (a.priceMonthlyCny === null) return 1;
  if (b.priceMonthlyCny === null) return -1;
  return a.priceMonthlyCny - b.priceMonthlyCny;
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

/** Explicit risk flags in riskNote that disqualify an item regardless of gates. */
export const RISK_FLAG_PATTERN = /灵车|暂停|跑路|风评不一|已过期/;

export interface GateResult {
  gate1: boolean;
  gate2: boolean;
  gate3: boolean;
  passed: boolean;
}

/**
 * Three-gate acceptance rule. An item is LISTED only if it passes ALL gates:
 *  - gate1 站外用户测评: at least one off-site user review on record
 *  - gate2 站内口碑讨论: at least one in-community reputation discussion on record
 *  - gate3 真实数据来源: at least one real data source AND official site verified
 * Any explicit risk flag in riskNote （灵车/暂停/跑路/风评不一/已过期） fails
 * the item regardless of evidence. Items that do not pass stay in the
 * internal verification pool and are never shown on the site.
 */
export function computeGates(item: IntelItem): GateResult {
  const gate1 = item.gateEvidence.offSiteReviews.length >= 1;
  const gate2 = item.gateEvidence.reputationDiscussions.length >= 1;
  const gate3 =
    item.gateEvidence.dataSources.length >= 1 && item.verifyStatus === "官网已核验";
  const riskFlagged = RISK_FLAG_PATTERN.test(item.riskNote);
  return { gate1, gate2, gate3, passed: gate1 && gate2 && gate3 && !riskFlagged };
}
