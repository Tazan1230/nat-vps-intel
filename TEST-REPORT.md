# 测试报告 — NAT VPS 情报中心（Vercel 版 v1）

测试日期：2026-12-06（本地，Node v24.22.1 / npm 10.9.4 / Next.js 15.5.29）
未做任何实际部署（无凭据），仅本地构建与冒烟。

## 构建结果：PASS

`npm install` 成功（29 个包），`npm run build` 成功，输出要点：

- ✓ Compiled successfully in 8.8s
- Linting and checking validity of types 通过
- 路由：`/` 静态预渲染（105 kB First Load JS），`/api/refresh` 动态路由

## 冒烟结果：PASS

本地以 `CRON_SECRET=test-secret-123 PORT=3100 npm start` 启动生产构建后实测：

| 检查项 | 结果 |
| --- | --- |
| GET `/` | HTTP 200，页面含「NAT VPS 情报中心」与统计区 |
| 统计渲染 | 总收录 25 · 对标池 12 · 达标推送 0 · 线索池 25（与种子数据一致） |
| 卡片渲染 | 25 张卡片，全部为「线索池」徽标，0 张「正式推送」（口碑/社区均为未核实，符合预期，未编造评级凑数） |
| GET `/api/refresh` 无密钥 | HTTP 401 `{"ok":false,"error":"unauthorized"}` |
| GET `/api/refresh` 错误密钥 | HTTP 401 |
| GET `/api/refresh` 正确密钥 | HTTP 200，约 4 秒返回：checked 12（对标池商家），reachable 8，逐家给出 status/错误名 |

refresh 可达性细节（实测快照，会随商家站点状态变化）：anyhk、miaomiao、
hypernat、miku、wawo 等返回 200；vps.soy 对 HEAD 返回 404（计为可达，
状态码如实报告）；kuxueyun 返回 403；akile.io 本次 fetch 失败（TypeError）；
natseek、7inet、bigchick 本次未达（与此前官网抓取失败记录一致）。

## 已知限制

1. **无数据库**：v1 数据为静态 `data/intel.json`，更新靠改文件重新部署；
   收藏、用户投递、自动入库未实现，README 已注明 Neon/Postgres 接入点。
2. **refresh 不写数据**：只报告商家官网可达性，不抓取套餐、不更新价格，
   返回的 `note` 字段已明示。
3. **达标推送为 0**：所有条目的好评、社区热度、最新讨论日期均为未核实/null，
   四项门槛（小众度 S/A + 好评较高 + 社区热度高且 90 天内有讨论 + 官网已核验）
   无法满足；这是诚实状态，后续逐家补来源后自动生效，代码无需改。
4. **流量趋势 / Google 广告**：无公开数据源，全部标「未核实」，未做量化筛选。
5. **价格排序**：仅 13 条有 `priceMonthlyCny` 数值，其余为 null 排在末尾；
   美元/港元价格未做汇率换算，只在 `priceText` 里保留原文。
6. **免费试用筛选**：目前没有任何条目 `freeTrial = 是`（已核验商家均无或待核），
   勾选后列表为空，页面空状态文案已说明。
7. **域名未绑定**：960617.xyz 的绑定步骤已写进 README（Cloudflare DNS 加记录、
   必须灰云 DNS only、Vercel Domains 添加等待验证），但实际部署与子域名选择
   （根域名 vs www/自拟子域名）待用户决定与提供 Vercel 账号访问。
8. **Vercel Hobby 商用限制**：免费版限个人非商用；Cloudflare 备选方案与
   Workers 10ms CPU 限制已在 README 说明。

## 变更测试：新增板块（VCC 虚拟卡 / AI 中转站）— 2026-12-06

本地改动，未推送 GitHub、未部署。

- 数据：`data/intel.json` 由 25 条增至 46 条 — 原 25 条补 `category:"vps-nat"`、`offerText:""`（其余字段值未改），合并 `data/new-categories-seed.json` 21 条（VCC 10、AI 中转站 11）。板块计数：VPS/NAT 25、VCC 虚拟卡 10、AI 中转站 11。
- 类型：`lib/types.ts` 新增 `category`、`offerText` 与 `CATEGORY_LABELS`；`computeTier` 逻辑未改。
- UI：顶部板块标签（全部/VPS·NAT/VCC 虚拟卡/AI 中转站，带计数），原有筛选（关键词、地区、只看达标、只看免费试用、只看对标池、排序）在板块内继续生效；卡片新增板块徽标，`offerText` 非空时高亮显示「优惠/免费」行。

### 构建：PASS

`npm run build` 成功（Next.js 15.5.29，Compiled successfully，类型检查通过；`/` 静态预渲染 105 kB First Load JS，`/api/refresh` 动态路由）。

### 冒烟：PASS

本地 `npm run start`（端口 3100）：

| 检查项 | 结果 |
| --- | --- |
| GET `/` | HTTP 200 |
| 板块标签 | 「全部（46）」「VPS·NAT（25）」「VCC 虚拟卡（10）」「AI 中转站（11）」均在页面中 |
| VCC 商家 | Vcc.io 在页面中 |
| AI 商家 | 鸭腿API中转站、API2D 在页面中 |
| 优惠行 | 「优惠/免费」高亮行存在（21 条新条目 offerText 非空） |
| GET `/api/refresh` 无密钥 | HTTP 401（与改动前一致） |
| 层级 | 46 条全部为线索池、达标 0（新条目好评/社区热度均为未核实，符合预期，未编造） |

## 应证排序与新鲜度丢弃（2026-12-06）

改动：多方应证/单源核验/未应证三级应证徽标（计算得出，不存 JSON）；最新讨论日期超过 60 天的条目从列表丢弃（日期为 null 的保留并排后）；默认排序改为「推荐排序」（正式推送优先 → 应证等级 → 最新讨论日期降序 → 价格升序），原价格/最新讨论排序保留可选。`computeTier` 与 `data/intel.json` 数据值未改动。

| 检查项 | 结果 |
| --- | --- |
| `npm run build` | PASS（`/` 静态预渲染、`/api/refresh` 动态路由） |
| GET `/` | HTTP 200 |
| 应证徽标 | 单源核验 29 条、未应证 17 条、多方应证 0 条（当前无条目带社区来源，符合预期） |
| 推荐排序 | 渲染顺序中 29 条单源核验全部排在 17 条未应证之前 |
| 过期丢弃 | 0 条（46 条 latestDiscussionDate 均为 null，未误丢；统计区不显示「过期丢弃」） |
| 条目数 | 丢弃前 46 → 丢弃后 46（页签计数：全部 46 / VPS·NAT 25 / VCC 10 / AI 11；卡片 46 张） |
| GET `/api/refresh` 无密钥 | HTTP 401（与改动前一致） |

## 三道门闸验收（2026-12-06）

改动：新增三道门闸验收规则，全部通过才展示，未通过的一概不收录（只留内部核验池）。`lib/types.ts` 新增 `GateEvidence`（offSiteReviews 站外用户测评 / reputationDiscussions 站内口碑讨论 / dataSources 真实数据来源）与 `computeGates`：gate1 = 站外测评 ≥1；gate2 = 站内口碑讨论 ≥1；gate3 = 数据来源 ≥1 且官网已核验；riskNote 含灵车/暂停/跑路/风评不一/已过期任一风险标记的直接不通过。`data/intel.json` 46 条全部补空 `gateEvidence`（未填任何证据，等后续调研逐家补）。UI：列表只展示通过门闸的条目；统计区显示「已收录 / 核验中未展示」（对标池/达标推送/线索池按通过子集计算）；板块页签只计通过数；板块通过数为 0 时显示「本板块暂无通过三道门闸核验的商家，核验中 N 家」；通过卡片带测评✓/口碑✓/数据✓徽标与三道门闸证据链接。原筛选/排序/层级逻辑在通过子集上继续生效。`computeTier` 与既有数据值未改动。

| 检查项 | 结果 |
| --- | --- |
| `npm run build` | PASS（`/` 静态预渲染、`/api/refresh` 动态路由） |
| GET `/` | HTTP 200 |
| 已收录 / 核验中未展示 | 0 / 46（46 条 gateEvidence 均为空，诚实状态，未编造证据） |
| 页签计数 | 全部（0）/ VPS·NAT（0）/ VCC 虚拟卡（0）/ AI 中转站（0），只计通过数 |
| 空状态 | 「本板块暂无通过三道门闸核验的商家，核验中 46 家」在页面中；卡片 0 张 |
| 风险标记 | 6 条 riskNote 带风险标记（酷雪云、natseek、DCI、edgeNAT、WildCard 野卡、DuPay），即使补证据也不通过 |
| GET `/api/refresh` 无密钥 | HTTP 401（与改动前一致） |
