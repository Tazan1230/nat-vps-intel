# 社区核验首家对账：vps.soy（2026-12-06 研究，未写入线上数据）

## 结论先行
- 8 家 S/A 候选中，本轮只有 **vps.soy** 找到可用的近期社区原帖证据，可升级为「多方应证」（官网已核验 + 社区来源），最新讨论日期 **2026-12-03**。
- 这两条帖子都是中性留档/提及，**不足以定「好评较高」或「社区热度高」**，所以 vps.soy 仍留在线索池，达标推送仍为 0。没有编造评级。
- 其余 7 家本轮均无可定级证据（见下），保持未核实。

## vps.soy 证据（两条，均为 NodeSeek 原帖）
1. **[NQ] vps.soy SG nat留档** — https://www.nodeseek.com/post-1102613-1
   - 帖内硬件/IP 体检报告时间：**2026-12-03 12:12:24 CST**（报告链接 Report.Check.Place/hardware/23YZ7QAL1.svg）
   - 内容：新加坡 NAT KVM（1 核 Broadwell、363MB 内存、7.8G 硬盘），LeaseWeb Singapore AS59253，IP 风险低，流媒体多项解锁（Reddit 屏蔽），25 端口阻断。中性实测留档，无褒贬评价。
   - 2026-12-06 研究时打开原文核对，标题与报告时间一致。
2. **深港/广港IX哪里买？** — https://www.nodeseek.com/post-1064675-1
   - 搜索结果显示 Last Updated 约 17 天前（约 2026-11-19）；帖内回复提及「买的 vpsone 6元一个月和 vps.soy 11多一个月」，另一回复称「vps.soy 好像售罄了」。
   - 性质：用户购买提及 + 售罄状态信息，非评价帖。

## 待批准的数据补丁（只改 vps.soy 一条，未执行）
在 `data/intel.json` 中 merchant = "vps.soy" 的条目上：
- `communitySources` 填入：
  - { "name": "NodeSeek [NQ] vps.soy SG nat留档 (2026-12-03)", "url": "https://www.nodeseek.com/post-1102613-1" }
  - { "name": "NodeSeek 深港/广港IX哪里买？(vps.soy 提及)", "url": "https://www.nodeseek.com/post-1064675-1" }
- `latestDiscussionDate` 填 `"2026-12-03"`
- `reputationRating`、`communityHeat` **保持「未核实」**；`reputationNote` 可补一句中性说明（两条 NodeSeek 提及均为中性留档/购买提及，不足以定好评与热度）。
- 预期效果（按 lib/types.ts 计算）：应证等级 单源核验 → **多方应证**，推荐排序升到最前；交付层级仍为线索池（四项门槛还差好评+热度）。60 天新鲜度丢弃以 2026-12-03 起算，2027-02-02 起（超过 60 天）若无新讨论会被自动丢弃——这正是用户定的规则。

## 其余 7 家本轮结果（2026-12-06 搜索，无可定级证据）
- **喵云 miaomiao.moe**：搜索结果被同名/近名商家（猫猫云 maomaoyun 等）淹没，未找到 miaomiao.moe 的社区原帖。保持未核实；注意重名隔离。
- **酷雪云 kuxueyun.com**：只有聚合测评站旧文（gwvpsceping 2026-05-02、2026-03-23），按「超过 2 个月丢弃」规则不可用；另有旧目录称其有口碑争议（约 278 天前抓取，已过期，仅支持保留风险标记）。保持未核实 + 灵车风险标记。
- **GlobalVM globalvm.top / anyhk.net / HyperNAT / Miku**：四家都只出现在同一篇「NAT机商家合集」里各一行（tclcoo 镜像页，约 28 天前，帖子自带「含部分灵车」免责）。合集一行提及不算独立讨论，未找到原帖站内讨论，聚合/镜像按口径只作线索，不作定级或应证证据。Miku 另有一篇博客促销文（zhuji.gd，约 21 天前，讲 HKG Pro 独立 IP 双十一促销，与 NAT 产品线不完全对应，属推广文），不作社区讨论证据。
- **哇沃 wawo.wiki**：未找到相关社区讨论（搜索结果无关）。保持未核实。

## 执行顺序（等用户点头）
1. 用户确认后，把上面的补丁写入 data/intel.json，本地 `npm run build` 通过后推 GitHub Tazan1230/nat-vps-intel（Vercel 自动部署），线上复核 vps.soy 卡片出现「多方应证」徽标。
2. 注意：每 2 小时检查 cron（nat-vps-intel-2h-push）今天 2026-12-06 11:04（Asia/Shanghai）首跑，也可能自行找到同一帖子并更新。若在首跑之后执行本补丁，先查 cron 运行结果与 intel.json 现状，避免重复写入。
3. 后续逐家核验继续按 COMMUNITY-VERIFY-PLAN.md 口径：NodeSeek/HostLoc/V2EX 等原帖优先，聚合站只作线索；好评较高需多篇独立正面帖且无集中投诉，热度高需 90 天内持续讨论。
