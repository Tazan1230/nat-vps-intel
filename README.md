# NAT VPS 情报中心（Vercel 版）

只收录一手消息的国内轻量云服务器 VPS / NAT 套餐优惠情报中心。
小众度以 **vps.soy** 为对标基准（几元/月、年付几十元、NAT 小鸡、官网极简）。

这是「先跑通」版本：Next.js（App Router + TypeScript），**无外部数据库**，
种子数据是仓库内的 `data/intel.json`，服务端渲染 + 客户端筛选。

## 交付标准（正式推送门槛）

一条情报只有同时满足以下四项才进「正式推送」，其余自动进「线索池」：

1. 小众度评级 S 或 A 级（对标 vps.soy）
2. 好评较高（`reputationRating = 好评较高`，须有来源）
3. 社区热度高（`communityHeat = 高`），且最新社区讨论在 90 天内
   （`latestDiscussionDate`，按最近一篇社区文章/帖子讨论该商家的时间算新鲜度）
4. 官网已核验（`verifyStatus = 官网已核验`）

流量趋势与 Google 广告投放无公开数据源，逐条如实标「未核实」，不编造结论。
目前口碑与社区数据均为未核实，因此达标推送数可能为 0，这是预期内的诚实状态。

## 本地运行

```bash
npm install
cp .env.example .env.local   # 把 CRON_SECRET 改成长随机字符串
npm run dev                  # http://localhost:3000
npm run build                # 生产构建
npm start                    # 运行生产构建
```

## Vercel 部署步骤

方式一（推荐，Git 导入）：

1. 把本目录推到 GitHub / GitLab / Bitbucket 仓库
2. 打开 https://vercel.com/new ，Import 该仓库（框架会自动识别为 Next.js）
3. 在项目 Settings → Environment Variables 里添加 `CRON_SECRET`（长随机字符串，
   例如 `openssl rand -hex 32` 生成）
4. Deploy，上线后得到 `*.vercel.app` 地址

方式二（CLI）：

```bash
npm i -g vercel
vercel link
vercel env add CRON_SECRET production
vercel --prod
```

注意：Vercel Hobby 免费版限个人非商用；若以后要变现，请迁 Cloudflare（见下方备选）。

## 自定义 .xyz 域名绑定步骤（域名：960617.xyz，DNS 托管在 Cloudflare）

本项目域名为 **960617.xyz**，DNS 已托管在 Cloudflare。
用户已决定（2026-12-06）使用子域名：**`gence.960617.xyz`**（根域名保留将来另作他用）。

具体步骤：

1. **先在 Vercel 添加域名**：Vercel 项目 → Settings → Domains → 输入
   `gence.960617.xyz` → Add。Vercel 会给出需要添加的 DNS 记录，以页面给出的值为准。
2. **再去 Cloudflare 加 DNS 记录**：Cloudflare 控制台 → 960617.xyz → DNS → Records → Add record：
   - 类型选 **CNAME**，名称填 `gence`，目标填 `cname.vercel-dns.com`
   - TTL 用 Auto 即可
3. **关键：Proxy status 必须设为「DNS only」（灰云），不要开 Proxied（橙云）**。
   Cloudflare 代理与 Vercel 边缘叠加会造成双重代理、SSL 证书验证失败或重定向循环；
   灰云直连 Vercel 后，SSL 由 Vercel 自动签发和续期。
4. 回到 Vercel 的 Domains 页面等待状态变为 Valid（通常几分钟，DNS 生效慢时可能更久），
   变为 Valid 后即可用该域名访问，HTTPS 自动可用。
5. 绑定后 `*.vercel.app` 地址仍可访问；正式入口以 `gence.960617.xyz` 为准。

## Cron 说明

`vercel.json` 已配置每日 Cron：

```json
{ "crons": [{ "path": "/api/refresh", "schedule": "0 2 * * *" }] }
```

- 每天 UTC 02:00 触发一次（Vercel Hobby 免费版每个 Cron 每天最多一次，正好够用）
- Vercel 会带 `Authorization: Bearer $CRON_SECRET` 调用 `/api/refresh`
- v1 的 refresh 只逐个检查对标池商家官网是否可达（HEAD，失败回退 GET，
  单站超时 5 秒、并发 6），返回 JSON 报告，**不写数据库、不改种子数据**
- 手动测试：`curl -H "Authorization: Bearer $CRON_SECRET" https://你的域名/api/refresh`

## 如何更新数据

直接编辑 `data/intel.json` 后重新部署（Git 推送即自动部署）。

- 每条字段含义见 `lib/types.ts`（含关键词逐项是/否/待核、好评、社区热度、
  最新讨论日期、风险提示等）
- `deliveryTier`（正式推送 / 线索池）由代码按四项门槛**计算**，不要在数据里手写
- 好评、社区热度、最新讨论日期必须附可查来源（`communitySources` 填社区名与帖链接），
  无证据保持「未核实」/ `null`，不要编造评分或帖子链接
- 相对知名的商家按对标标准降级（B/C 级），过期活动在 `riskNote` 标注已过期

## 后续接数据库建议

v1 用静态 JSON 是为了先跑通。需要收藏、投递、自动入库时再接数据库：

- 推荐 Neon（Postgres，Vercel Marketplace 可直接开通免费档）或 Supabase
- 接入点：`lib/intel.ts` 的 `getIntelItems()` 改为查库；`app/api/refresh/route.ts`
  在可达性检查后把结果写回库；表结构可直接照 `lib/types.ts` 的 `IntelItem` 建
- 迁移后种子 JSON 可作为初始导入数据保留在仓库里

## Cloudflare 备选说明（跑不通再换）

- 优点：Pages 静态带宽不限、允许商用、域名 DNS 与托管一体化，D1 免费档够用
- 坑：Workers 免费版每请求只有 **10ms CPU、50 个子请求**，每日刷新要抓几十个商家站，
  很容易超限被终止；迁移时需要把刷新任务拆小或改用外部定时器分批触发
- 结论：先用 Vercel 验证全流程；若商用合规或流量成为问题，再迁 Cloudflare
  （前端 Pages + Workers + D1，数据模型与本仓库一致，可直接复用 `data/intel.json` 导入）
