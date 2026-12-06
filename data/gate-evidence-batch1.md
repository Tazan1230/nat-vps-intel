# 三道门闸核验报告 — 第一批（20 家）

核验日期：2026-12-06。门闸：①站外用户测评（非营销博主）②站内用户口碑讨论 ③真实数据来源。
规则：只认真实可打开的原帖/官网；聚合站、联盟博客、商家自推不计；证据超 2 个月（2026-10-06 之前）作废。
**结论：20 家中仅 4 家三门全过（vps.soy、哇沃 wawo.wiki、AkileCloud、ByteVirt），其余 16 家按规则不收录、留内部核验池。**
门闸失败统计：①失败 14 家 ②失败 15 家 ③失败 4 家。
注意：通过≠好评——vps.soy 的口碑帖偏负面（多次宕机）、哇沃/Akile 口碑褒贬不一；三门只验「证据存在」，好评与热度仍需按交付标准另行定级。
结构化数据见 gate-evidence-batch1.json。

---

# Three-gate verification — group 1 (2026-12-06)

Cutoff: evidence before 2026-10-06 excluded. Marketing/affiliate blogs and aggregator roundups do not count for gates 1–2.

## vps.soy — PASS (all three gates)
- **Gate 1 (user test):** NodeSeek "[NQ] vps.soy SG nat留档" (2026-12-03) — full user-run hardware/IP reports. Quote: "报告时间：2026-12-03 12:12:24 CST" / "内存：总容量 363 MB". Neutral archive — counts as a test, not as praise.
- **Gate 2 (reputation discussion):** NodeSeek "有没有用vps.soy深港ix的，是不是挂了" (~2026-11-16). Quote: "这家就是yt下游的吧…这两周炸两次了". Real user experience discussion (negative-leaning). The post-1064675-1 purchase mention alone was judged too weak.
- **Gate 3:** https://vps.soy fetched 2026-12-06, HTTP 200, states pricing (轻量服务器 ￥10/实例起 etc.).

## 喵云 miaomiao.moe — FAIL (gates 1, 2)
- Gate 1: only a GitHub Gist promo roundup and a vpszhijia marketing blog (193 days old). NodeSeek results are trade posts.
- Gate 2: no recent reputation discussion; trade listings only.
- Gate 3: official site loads (HTTP 200), product lines listed, no homepage prices.

## 酷雪云 kuxueyun.com — FAIL (gates 1, 2, 3)
- Gate 1: real NodeSeek tests exist but all from 2024 (e.g. "年付4.9刀，独立V6，V4出口，性能不错") — expired by the 2-month rule. Recent GitHub guide is marketing.
- Gate 2: no recent discussion found.
- Gate 3: official site returned HTTP 403 on fetch 2026-12-06 — pricing not re-confirmed.

## GlobalVM globalvm.top — FAIL (gates 1, 2)
- Gate 1: NodeSeek tests from 2023 only (朝鲜/南极 NAT 测评) — expired.
- Gate 2: only a one-line roundup entry.
- Gate 3: official site loads (HTTP 200), WARP NAT categories listed, no homepage prices.

## anyhk.net — FAIL (gates 1, 2)
- Gate 1: no genuine user test found; aggregators only.
- Gate 2: roundup one-liners only.
- Gate 3: official site loads (HTTP 200) with stated pricing (¥5.83/月起).


---

# Three-Gate Verification — Group G2 (5 VPS/NAT merchants)

Checked 2026-12-06. Cutoff: evidence before 2026-10-06 does not count. Marketing/affiliate blogs and aggregator roundups excluded from gate1/gate2. Verdict = pass only if all three gates have ≥1 qualifying, openable source.

## 1. HyperNAT hypernat.com — FAIL

- **① 站外用户测评: ✗** No genuine user test on/after 2026-10-06. Found only old/marketing items: VPS小白 blog test (2023-09-11, with coupons), VPSLOG test record (2024-02-09, affiliate links), NodeSeek HKT 手测 (2025-05-04).
- **② 站内口碑讨论: ✗** No reputation discussion on/after 2026-10-06. LINUX DO thread asking what kind of merchant hypernat.com is (~2026-08, before cutoff) includes: "网站ui看着好丑，不知道是不是正经做的" — genuine discussion, but too old to count.
- **③ 真实数据来源: ✓ (partial)** Official site + store load (fetched 2026-12-06) and state specs, e.g. "2 Cores CPU / 512MB RAM / 10GB（企业级Nvme）硬盘 / 不限量 流量". Price numerals were not in the fetched text, so no price is claimed.
- **Verdict: fail** (gate1, gate2).

## 2. Miku mikucloud.co — FAIL

- **① 站外用户测评: ✗** Only the 2023 NodeSeek promo post (script version "2023.09.22", discount codes) and old blogger reviews. A blog updated 2026-11-04 mentions a MikuCloud plan bought years earlier — no test data, blogger content, excluded. ⚠️ Most "Mkcloud" (mkcloud.net) results are a **different merchant** and were excluded.
- **② 站内口碑讨论: ✗** NodeSeek post-1050219-1 (~2026-11-13) only lists: "mikucloud.co，AS211759…主营港台vps" — an ASN trivia mention, no user experience/reputation content.
- **③ 真实数据来源: ✓ (partial)** Official site loads (2026-12-06), states "AS211759 · Since 2022" and HK/TW product lines (cloud servers, broadband VDS, NAT). Concrete prices were not in the fetched text.
- **Verdict: fail** (gate1, gate2).

## 3. 哇沃 wawo.wiki — PASS

- **① 站外用户测评: ✓** NodeSeek "NQ-WAWO HK-Simple-2G-47 年付59¥ 自用留档", report time "2026-11-18 00:07:00 CST" — full hardware/IP-quality test data from a user's own machine.
- **② 站内口碑讨论: ✓** NodeSeek comparison thread (~2026-11-14): users rank from personal use, e.g. "现在恢复期感觉zouter>wawo>akile". Also "wawo风险提醒" (~2026-10-21) relaying that the merchant "有权对低价套餐进行强制退余额回收", with user replies. ⚠️ Reputation is mixed/risk-flagged, not clearly positive.
- **③ 真实数据来源: ✓** wawo.wiki loads (2026-12-06); store pages state specs e.g. "處理器 1vcpu / 記憶體 512M / 磁盤 10G SSD / 流量 500GB". Price numerals not in fetched text.
- **Verdict: pass** (all three gates have qualifying evidence; reputation quality is mixed — see ②).

## 4. AkileCloud akile.io — PASS

- **① 站外用户测评: ✓** NodeSeek "Akile LAXLite-Mini 15.99¥/月", report "2026-11-19 23:25:49 CST"; and "Akile TWHinet-Mini-NAT 留档", report "2026-11-06 10:39:51 CST", where the user calls it "吃灰的垃圾 hinet" — independent user test, negative tone.
- **② 站内口碑讨论: ✓** "留了1个AKile 澳门 MOLite-One还是很实用的" (~2026-11-19): "YouTube原生无广告，当日常电视看了". Also "akile 审核过了是不是就要打钱了" (2026-10-17): OP complains "他家的la pro 偷偷换线路了就没意思了". Reputation is mixed.
- **③ 真实数据来源: ✓** akile.io loads (2026-12-06) with a visible pricing table, e.g. "MOLite-Mini … 24.99CNY/Month".
- **Verdict: pass** (evidence exists in all gates; reputation mixed).

## 5. ByteVirt bytevirt.com — PASS

- **① 站外用户测评: ✓** NodeSeek "[NQ自测留档]bytevirt VPS-2048-KVM-HK", report "2026-11-11 17:35:04 CST" (uptime 21 days, full bench data); "bytevirt sg 3.5$", report "2026-11-13 23:57:00 CST".
- **② 站内口碑讨论: ✓** NodeSeek "ByteVirt TW Hinet 这一款 IP 质量怎么样" (report 2026-11-11): user asks "用来当 cladue 的 落地机靠谱吗？" and posts full test data for community judgement.
- **③ 真实数据来源: ✓** Official NAT-LXC store page loads (2026-12-06) stating specs, e.g. "512 MB RAM / 6 GB SSD / 20 IPv4 NAT Ports / 550 GB @ 500 Mbps", plus per-location Looking Glass links. Price numerals not in fetched text.
- **Verdict: pass.**

## Notes / excluded finds

- A NodeSeek wawo test post (post-1094986-1, "HkPis-Lite-0.5G-37…测评留档", 2026-11-30 per Telegram push mirrors) returned **404** on direct fetch, so it was **not** counted — only openable sources count.
- Blogger/affiliate reviews (VPS小白, 老刘博客, VPSLOG, VPS-Craft, lumovps, zhanguopro, etc.) were excluded from gate1/gate2 per the rules, even when recent.
- Gate3 price numerals were directly visible only on akile.io; for the other four, official pages loaded and stated plans/specs but prices did not appear in text-fetch output — noted honestly per merchant rather than inferred.


---

# VCC 三门核验摘要（G3 批次，2026-12-06）

标准：①站外用户测评（真人实测，排除联盟/营销博客）②站内口碑讨论（社区用户帖，排除商家自推）③真实数据来源（官网可打开且明示费率/卡信息）。证据须在 2026-10-06 之后。三门全过才 pass。

## 1. Vcc.io — fail（gate1 ✗ / gate2 ✗ / gate3 ✓）
- gate1：无合格证据。cryptwerk 目录页标注「No reviews yet. Be the first to review Vcc.io」；官网 Reviews 页为官方自述，不计入用户测评。Reddit/YouTube 检索无用户实测（vcc.is 的 Trustpilot 属另一域名，不计入）。
- gate2：`site:nodeseek.com Vcc.io` 无结果；HostLoc/V2EX/Reddit 未见讨论帖。
- gate3 ✓：官网明示「Cards from $3」「Deposit 3% · withdraw 3%」「No monthly fee」，标注 Fees last updated 4 Dec 2026。https://vcc.io/

## 2. RDVCC 融达虚拟信用卡 — fail（gate1 ✗ / gate2 ✗ / gate3 ✓）
- gate1：无合格证据。仅 vccfinder/vccdir 联盟聚合评测（排除）；SourceForge 显示「Overall 0.0 / 5」，无用户评价。vccdir 自述未定位到实质独立测评。
- gate2：`site:nodeseek.com RDVCC` 无结果；Reddit 检索无相关帖。
- gate3 ✓：官网明示「充值 0.5%、开卡 $1 起」「0 月费 0 年费 0 注销卡费」，提现每笔 $2。https://rdvcc.com

## 3. 79Card — fail（gate1 ✗ / gate2 ✗ / gate3 ✗）
- gate1：无合格证据。仅联盟聚合评测（排除，vccdir 自述未做真实刷卡测试）；Gridinsoft 标注「no established public user-review history」。
- gate2：`site:nodeseek.com 79Card` 无结果；未见社区用户讨论。
- gate3：官网可打开，但未公布开卡/充值费率数字，仅称「具体金额以正式费率说明和服务协议为准」，仅有 1.5% 返现营销信息，核心费用不可核验。

## 4. FunPay（funpayfi.com） — fail（gate1 ✗ / gate2 ✗ / gate3 ✗）
- gate1：无合格证据。仅 virtualcardx 2025-12-03 评测（联盟博客且早于两月门槛，排除）；其余 FunPay 结果为无关游戏市场 funpay.com（不同主体）。
- gate2：`site:nodeseek.com FunPay` 无结果；未见针对 funpayfi 的用户讨论。
- gate3：官网可打开但仅口号文案，「Active Card Bins … No data」，未公布任何费率，页脚 © 2023，费用不可核验。

## 5. UeePay — fail（gate1 ✗ / gate2 ✗ / gate3 ✗）
- gate1：无合格证据。仅 visaspay/vccfinder/virtualcardx 联盟推广（排除；实测文为 2025-02-11，超期）；kjbridge 帖带邀请码属推广。
- gate2：NodeSeek 仅推广版块商家自推帖，如「1U开卡、1%充值，最高0.5%消费返现」（huazai），非用户口碑讨论。
- gate3：官网为动态加载应用，抓取无文本无法核验；第三方核查称「The public site publishes no fee table and no license number」，费用需登录后查看。

## 结论
5 家全部 fail。共性问题：gate1/gate2 普遍缺真人测评与社区口碑（公开信息几乎全是联盟聚合站与商家自推）；Vcc.io、RDVCC 仅 gate3（官网费率）成立；79Card、FunPay、UeePay 连官网费率都不可核验。按三门规则，5 家均不收录，留内部核验池。


---

# AI中转站三门核验 G4（2026-12-06 核验，新鲜度线 2026-10-06）

判定规则：三门全过才 pass。聚合测评站（eggstriker、aitshirtdesign、veridrop、freeairouter、holysheep 等）与营销/联盟内容不计入 gate1/gate2；2026-10-06 之前证据不计入。

## 1. 鸭腿API中转站（yatui.cc）— ❌ fail
- gate1 站外用户测评：**无**。检索「鸭腿API中转站 yatui.cc 测评/评价」及 YouTube，只命中官网自身，无论坛实测/Reddit/YouTube 用户评测。
- gate2 站内口碑讨论：**无**。NodeSeek 检索无该商家讨论（命中均为无关帖），linux.do/V2EX/HostLoc 亦无。
- gate3 真实数据来源：✅ 官网 2026-12-06 可打开。原文：「注册后有 0.1 测试额度」「新用户注册即获得免费体验额度，无需绑定支付方式」，渠道倍率 0.02–0.2×。

## 2. API2D（api2d.com）— ❌ fail（gate2 缺失）
- gate1：✅ 华为云开发者社区用户实测帖（2026-11-29 抓取确认，复盘 2026 年 10 月下旬故障，含压测方法与数据）：「API2D 约 110 QPS 排队延迟上升，但不直接拒绝」「逐条转发，但断流时没有错误事件」。注：该帖结论偏向 4SAPI，有软文倾向风险，已标注。
- gate2：**无（新鲜度）**。V2EX 帖为 2023 年，linux.do 提及为 2026-01/2025-07，均早于 2026-10-06。
- gate3：✅ 官网可打开。原文：「聊天接口价格约为OpenAI的1.5倍（3.5元充值档位除外）」「每次调用最低消耗1P，命中缓存免费」。

## 3. PackyAPI（PackyCode）（packyapi.com）— ❌ fail（gate1 缺失）
- gate1：**无（新鲜度/性质）**。Telegram「技术拾荒者」8 家横评数据为 2026 年 4 月；hu-qian 评测 2025-11-26；其余均为聚合测评站，不计入。linux.do 讨论帖（2025-11、2026-01/02）均过期。
- gate2：✅ NodeSeek 帖（约 2026-11-17）：「我一直用PackyAPI，虽然很多人说它不好，但我觉得挺好用」。
- gate3：✅ 官网可打开（页面标注 Updated 2026-12-05）：一站式接入 Claude/Claude Code/GPT/Codex/Gemini/Azure OpenAI。注：首页无公开价格表与免费额度。

## 4. 302.AI（302.ai）— ❌ fail（gate1+gate2 缺失）
- gate1：**无**。trustscope 两篇（2026-10-26/11-01）是安全资讯站报道 2026 年 8 月 Azure 存储桶数据暴露，非用户实测；其余为聚合测评/联盟内容。另注意该数据暴露事件本身属风险信号（17.6M 文件，2026 年 9 月已关闭，官方未公开说明）。
- gate2：**无**。V2EX 帖 t/1259090（2026-11-23）仅在通用选型建议中列举 302.AI，无第一手口碑，不计入；linux.do 提及均为 2026-01/02 及 2025 年，过期。
- gate3：✅ 官网可打开，首页公开大量模型价，如 sale/claude-fable-5-2 输入 $6.8/1M、输出 $34/1M tokens。

## 5. AIHubMix（aihubmix.com）— ❌ fail（gate2 缺失）
- gate1：✅ 掘金用户实测复盘（2026-11-30，实测基准 2026-10-31）：「DeepInfra（200 并发）与 AIHubMix（10/29–11/12 两周半价）适合作为高性价比弹性路由」，含具体价格表；✅ 华为云社区实测帖：「AiHubMix 约 120 QPS 部分渠道熔断，成功率缓慢下滑」。
- gate2：**无（新鲜度）**。EndeavourOS 论坛 PSA 帖为 2026-08-24（过期）；linux.do 最新为 2026-04-01；rate.linux.do/check.linux.do 未收录。
- gate3：✅ 官网可打开：「730+ models」「Pay as you go」，博客 2026-12-04 仍更新，有状态页 status.aihubmix.com。

## 附注（不计入判定）
- Veridrop 近期检测（PackyAPI 2026-11-27/30、302.AI 2026-11-19、AIHubMix 2026-11-30）属聚合检测数据，按规则不计入 gate1，仅作背景参考。
- 五家 gate3 均通过（官网存活且价格/模型信息可核）；本轮全部卡在 gate1/gate2 的「真实用户证据 + 2 个月新鲜度」组合上。


---

