"use client";

import { useMemo, useState } from "react";
import {
  computeTier,
  computeStats,
  computeCorroboration,
  computeGates,
  compareRecommended,
  isExpired,
  CATEGORY_LABELS,
  type Category,
  type CorroborationLevel,
  type IntelItem,
  type Region,
} from "@/lib/types";

type SortMode = "recommended" | "priceAsc" | "latestDiscussion";
type RegionFilter = "全部" | Region;
type CategoryFilter = "全部" | Category;

const CATEGORY_TABS: Array<{ value: CategoryFilter; label: string }> = [
  { value: "全部", label: "全部" },
  { value: "vps-nat", label: "VPS·NAT" },
  { value: "vcc", label: CATEGORY_LABELS.vcc },
  { value: "ai-relay", label: CATEGORY_LABELS["ai-relay"] },
];

const KW_LABELS: Array<[keyof IntelItem["kwDetail"], string]> = [
  ["vps", "VPS"],
  ["nat", "NAT"],
  ["hk", "HK"],
  ["portForward", "端口转发"],
  ["freeTrial", "免费试用"],
];

const CORROBORATION_BADGE_CLASS: Record<CorroborationLevel, string> = {
  "多方应证": "badge badge-corr-multi",
  "单源核验": "badge badge-corr-single",
  "未应证": "badge badge-corr-none",
};

function freshnessLabel(date: string | null): string {
  if (!date) return "未核实";
  return date;
}

function GateEvidenceLinks({ label, sources }: { label: string; sources: IntelItem["gateEvidence"]["offSiteReviews"] }) {
  return (
    <span>
      {label}：{sources.map((s, i) => (
        <span key={i}>{i > 0 ? "、" : ""}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></span>
      ))}
    </span>
  );
}

export default function IntelExplorer({ items }: { items: IntelItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("全部");
  const [region, setRegion] = useState<RegionFilter>("全部");
  const [onlyQualified, setOnlyQualified] = useState(false);
  const [onlyFreeTrial, setOnlyFreeTrial] = useState(false);
  const [onlyBenchmark, setOnlyBenchmark] = useState(false);
  const [sort, setSort] = useState<SortMode>("recommended");

  // Freshness discard: known latest-discussion dates older than 60 days are
  // excluded from the listing entirely; unknown (null) dates are kept.
  const { freshItems, expiredCount } = useMemo(() => {
    const fresh: IntelItem[] = [];
    let expired = 0;
    for (const item of items) {
      if (isExpired(item)) expired += 1;
      else fresh.push(item);
    }
    return { freshItems: fresh, expiredCount: expired };
  }, [items]);

  // Three-gate acceptance: only items passing ALL gates （站外用户测评 +
  // 站内口碑讨论 + 真实数据来源， and no explicit risk flag) are listed.
  // Everything else stays in the internal verification pool, unshown.
  const { passedItems, gateHiddenCount, hiddenByCategory } = useMemo(() => {
    const passed: IntelItem[] = [];
    const hidden: Record<CategoryFilter, number> = {
      "全部": 0,
      "vps-nat": 0,
      vcc: 0,
      "ai-relay": 0,
    };
    for (const item of freshItems) {
      if (computeGates(item).passed) {
        passed.push(item);
      } else {
        hidden["全部"] += 1;
        hidden[item.category] += 1;
      }
    }
    return { passedItems: passed, gateHiddenCount: hidden["全部"], hiddenByCategory: hidden };
  }, [freshItems]);

  const stats = useMemo(() => computeStats(passedItems), [passedItems]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      "全部": passedItems.length,
      "vps-nat": 0,
      vcc: 0,
      "ai-relay": 0,
    };
    for (const item of passedItems) counts[item.category] += 1;
    return counts;
  }, [passedItems]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = passedItems.filter((item) => {
      if (category !== "全部" && item.category !== category) return false;
      if (q) {
        const hay = `${item.merchant} ${item.url} ${item.priceText} ${item.riskNote} ${item.offerText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (region !== "全部" && item.region !== region) return false;
      if (onlyQualified && computeTier(item) !== "正式推送") return false;
      if (onlyFreeTrial && item.kwDetail.freeTrial !== "是") return false;
      if (onlyBenchmark && !item.isBenchmark) return false;
      return true;
    });
    const sorted = [...filtered];
    if (sort === "recommended") {
      sorted.sort((a, b) => compareRecommended(a, b));
    } else if (sort === "priceAsc") {
      sorted.sort((a, b) => {
        if (a.priceMonthlyCny === null && b.priceMonthlyCny === null) return 0;
        if (a.priceMonthlyCny === null) return 1;
        if (b.priceMonthlyCny === null) return -1;
        return a.priceMonthlyCny - b.priceMonthlyCny;
      });
    } else {
      sorted.sort((a, b) => {
        if (!a.latestDiscussionDate && !b.latestDiscussionDate) return 0;
        if (!a.latestDiscussionDate) return 1;
        if (!b.latestDiscussionDate) return -1;
        return b.latestDiscussionDate.localeCompare(a.latestDiscussionDate);
      });
    }
    return sorted;
  }, [passedItems, query, category, region, onlyQualified, onlyFreeTrial, onlyBenchmark, sort]);

  return (
    <div>
      <section className="stats" aria-label="统计">
        <div className="stat"><strong>{passedItems.length}</strong><span>已收录</span></div>
        <div className="stat"><strong>{gateHiddenCount}</strong><span>核验中未展示</span></div>
        <div className="stat"><strong>{stats.benchmark}</strong><span>对标池</span></div>
        <div className="stat"><strong>{stats.qualified}</strong><span>达标推送</span></div>
        <div className="stat"><strong>{stats.leadPool}</strong><span>线索池</span></div>
        {expiredCount > 0 ? (
          <div className="stat"><strong>{expiredCount}</strong><span>过期丢弃</span></div>
        ) : null}
      </section>

      <nav className="tabs" aria-label="情报板块">
        {CATEGORY_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            className={category === tab.value ? "tab tab-active" : "tab"}
            aria-pressed={category === tab.value}
            onClick={() => setCategory(tab.value)}
          >
            {tab.label}（{categoryCounts[tab.value]}）
          </button>
        ))}
      </nav>

      <section className="filters" aria-label="筛选">
        <input
          type="search"
          placeholder="搜索商家 / 关键词 / 价格…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="关键词搜索"
        />
        <select value={region} onChange={(e) => setRegion(e.target.value as RegionFilter)} aria-label="地区">
          <option value="全部">全部地区</option>
          <option value="HK">HK</option>
          <option value="国内">国内</option>
          <option value="其他">其他</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as SortMode)} aria-label="排序">
          <option value="recommended">推荐排序</option>
          <option value="priceAsc">价格从低到高</option>
          <option value="latestDiscussion">最新社区讨论</option>
        </select>
        <label><input type="checkbox" checked={onlyQualified} onChange={(e) => setOnlyQualified(e.target.checked)} /> 只看达标推送</label>
        <label><input type="checkbox" checked={onlyFreeTrial} onChange={(e) => setOnlyFreeTrial(e.target.checked)} /> 只看免费试用</label>
        <label><input type="checkbox" checked={onlyBenchmark} onChange={(e) => setOnlyBenchmark(e.target.checked)} /> 只看对标池</label>
      </section>

      <p className="count">当前显示 {visible.length} 条</p>

      {categoryCounts[category] === 0 ? (
        <p className="empty">本板块暂无通过三道门闸核验的商家，核验中 {hiddenByCategory[category]} 家。三道门闸：站外用户测评（非第三方营销博主）、站内用户口碑讨论、真实数据来源，全部通过才收录展示。</p>
      ) : visible.length === 0 ? (
        <p className="empty">没有符合条件的条目。达标推送需要四项全达标（小众度 S/A + 好评较高 + 社区热度高且 90 天内有讨论 + 官网已核验），目前口碑与社区数据均为未核实，因此达标数可能为 0。</p>
      ) : (
        <div className="grid">
          {visible.map((item) => {
            const tier = computeTier(item);
            const corroboration = computeCorroboration(item);
            return (
              <article key={item.id} className="card">
                <header>
                  <h2>
                    <a href={item.url} target="_blank" rel="noopener noreferrer">{item.merchant}</a>
                  </h2>
                  <span className="badges">
                    <span className="badge badge-cat">{CATEGORY_LABELS[item.category]}</span>
                    <span className="badge badge-gate">测评✓</span>
                    <span className="badge badge-gate">口碑✓</span>
                    <span className="badge badge-gate">数据✓</span>
                    <span className={CORROBORATION_BADGE_CLASS[corroboration]}>{corroboration}</span>
                    <span className={tier === "正式推送" ? "badge badge-ok" : "badge badge-lead"}>{tier}</span>
                  </span>
                </header>
                <p className="price">{item.priceText}</p>
                {item.offerText ? <p className="offer">优惠/免费：{item.offerText}</p> : null}
                {item.portsText ? <p className="meta">端口：{item.portsText}</p> : null}
                <ul className="tags">
                  <li>小众度：{item.nicheRating}级（对标 vps.soy）</li>
                  <li>来源：{item.sourceType}</li>
                  <li>核验：{item.verifyStatus}</li>
                  <li>地区：{item.region}</li>
                  {item.isBenchmark ? <li>对标池</li> : null}
                </ul>
                <p className="meta">
                  关键词：{KW_LABELS.map(([k, label]) => `${label} ${item.kwDetail[k]}`).join(" · ")}
                </p>
                <p className="meta">好评：{item.reputationRating}{item.reputationNote ? `（${item.reputationNote}）` : ""}</p>
                <p className="meta">
                  社区热度：{item.communityHeat} · 最新讨论：{freshnessLabel(item.latestDiscussionDate)}
                  {item.communitySources.length > 0 ? (
                    <> · 来源：{item.communitySources.map((s, i) => (
                      <span key={i}>{i > 0 ? "、" : ""}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></span>
                    ))}</>
                  ) : null}
                </p>
                <p className="meta">流量趋势：{item.trafficStatus} · Google 广告：{item.adsStatus}</p>
                <p className="meta">
                  三道门闸证据：<GateEvidenceLinks label="站外测评" sources={item.gateEvidence.offSiteReviews} /> · <GateEvidenceLinks label="站内口碑" sources={item.gateEvidence.reputationDiscussions} /> · <GateEvidenceLinks label="数据来源" sources={item.gateEvidence.dataSources} />
                </p>
                {item.riskNote ? <p className="risk">风险提示：{item.riskNote}</p> : null}
                <p className="meta"><a href={item.url} target="_blank" rel="noopener noreferrer">{item.url}</a></p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
