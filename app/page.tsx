import IntelExplorer from "@/components/IntelExplorer";
import { getIntelItems } from "@/lib/intel";

export default function HomePage() {
  const items = getIntelItems();
  return (
    <main className="wrap">
      <h1>NAT VPS 情报中心</h1>
      <p className="intro">
        只收录一手消息（商家官网 / 官方频道），设三个板块：VPS / NAT（国内轻量云服务器
        与 NAT 套餐优惠）、VCC 虚拟卡、AI 中转站（注册免费/优惠网链）。小众度以 vps.soy
        为对标基准；正式推送需同时满足：小众度 S/A
        级、好评较高、社区热度高且 90 天内有社区讨论、官网已核验。其余条目只进线索池。
        流量趋势与 Google 广告投放无公开数据源，逐条如实标「未核实」。
      </p>
      <IntelExplorer items={items} />
      <footer className="footer">
        <p>数据为仓库内静态种子数据（data/intel.json），每日 Cron 仅做商家官网可达性检查，不写数据库。</p>
      </footer>
    </main>
  );
}
