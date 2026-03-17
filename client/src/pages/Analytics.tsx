import { useMemo } from "react";
import { useApp, TIER_CONFIG, ChainData } from "../lib/types";
import Layout from "../components/Layout";
import { Link } from "wouter";
import { TrendingUp, ShieldCheck, ShieldX, AlertTriangle } from "lucide-react";

export default function AnalyticsPage() {
  const { chains } = useApp();

  const stats = useMemo(() => {
    const total = chains.length;

    const byTier = Object.fromEntries(
      Object.keys(TIER_CONFIG).map(t => [t, chains.filter(c => c.privacy_tier === t)])
    );

    const byCMP = chains.reduce((acc, c) => {
      const v = c.cmp_vendor || "Unknown";
      acc[v] = (acc[v] || []);
      acc[v].push(c);
      return acc;
    }, {} as Record<string, ChainData[]>);

    const byCategory = chains.reduce((acc, c) => {
      const cat = c.category.split('/')[0];
      acc[cat] = (acc[cat] || []);
      acc[cat].push(c);
      return acc;
    }, {} as Record<string, ChainData[]>);

    const caStats = {
      bannerDetected: chains.filter(c => c.ca?.banner_detected).length,
      doNotSell: chains.filter(c => c.ca?.do_not_sell).length,
      dsarPresent: chains.filter(c => c.ca?.dsar_url).length,
    };

    const euStats = {
      bannerDetected: chains.filter(c => c.eu?.banner_detected).length,
      gdprBanner: chains.filter(c => c.eu?.banner_type === 'accept_reject').length,
      euSpecificPage: chains.filter(c => c.eu?.eu_specific_page).length,
    };

    const gaStats = {
      bannerDetected: chains.filter(c => c.ga?.banner_detected).length,
      doNotSellShown: chains.filter(c => c.ga?.do_not_sell_shown).length,
      privacyIconShown: chains.filter(c => c.ga?.privacy_icon_shown).length,
    };

    const ccpaCompliant = chains.filter(c => c.ccpa_rights === "Yes" && c.do_not_sell_link === "Yes").length;
    const hasGPC = chains.filter(c => c.gpc_support === "Yes").length;
    const hasDSAR = chains.filter(c => c.dsar_form_url && c.dsar_form_url !== "None").length;
    const noCMP = chains.filter(c => c.cmp_vendor === "None").length;

    return { total, byTier, byCMP, byCategory, caStats, euStats, gaStats, ccpaCompliant, hasGPC, hasDSAR, noCMP };
  }, [chains]);

  const tierOrder = ["tier1_best_in_class", "tier2_strong", "tier3_basic", "tier4_minimal"];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-foreground mb-1">Privacy Analytics</h1>
          <p className="text-sm text-muted-foreground">Aggregate analysis of privacy program maturity across {stats.total} QSR chains</p>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <MetricCard
            value={`${Math.round(stats.ccpaCompliant / stats.total * 100)}%`}
            label="CCPA Compliant"
            sub={`${stats.ccpaCompliant} chains`}
            color="text-blue-600"
          />
          <MetricCard
            value={`${Math.round((stats.total - stats.noCMP) / stats.total * 100)}%`}
            label="Have a CMP"
            sub={`${stats.total - stats.noCMP} chains`}
            color="text-green-600"
          />
          <MetricCard
            value={`${Math.round(stats.hasGPC / stats.total * 100)}%`}
            label="GPC Support"
            sub={`${stats.hasGPC} chains`}
            color="text-purple-600"
          />
          <MetricCard
            value={`${Math.round(stats.caStats.doNotSell / stats.total * 100)}%`}
            label="Do Not Sell Link"
            sub={`${stats.caStats.doNotSell} chains`}
            color="text-amber-600"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Tier distribution */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="text-sm font-semibold mb-4">Privacy Tier Distribution</h2>
            <div className="space-y-3">
              {tierOrder.map(tierKey => {
                const cfg = TIER_CONFIG[tierKey as keyof typeof TIER_CONFIG];
                const chains = stats.byTier[tierKey] || [];
                const pct = Math.round(chains.length / stats.total * 100);
                return (
                  <div key={tierKey}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs flex items-center gap-2">
                        <span className={`status-dot ${cfg.dot}`} />
                        {cfg.label}
                      </span>
                      <span className="text-xs font-mono font-bold text-foreground">
                        {chains.length} <span className="text-muted-foreground font-normal">({pct}%)</span>
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${pct}%`, background: cfg.color }}
                      />
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {chains.slice(0, 5).map(c => (
                        <Link key={c.slug} href={`/chain/${c.slug}`} className="text-[10px] text-muted-foreground hover:text-primary no-underline">
                          {c.name}
                        </Link>
                      ))}
                      {chains.length > 5 && <span className="text-[10px] text-muted-foreground">+{chains.length - 5} more</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CMP vendor distribution */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="text-sm font-semibold mb-4">CMP Vendor Market Share</h2>
            <div className="space-y-3">
              {Object.entries(stats.byCMP)
                .sort((a, b) => b[1].length - a[1].length)
                .map(([vendor, vendorChains]) => {
                  const pct = Math.round(vendorChains.length / stats.total * 100);
                  const colors: Record<string, string> = {
                    OneTrust: "#FF8300",
                    TrustArc: "#0073BB",
                    Cookiebot: "#1E85BE",
                    CookieYes: "#14A96F",
                    Custom: "#6b7280",
                    None: "#ef4444",
                    Unknown: "#9ca3af",
                  };
                  return (
                    <div key={vendor}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-mono font-medium">{vendor}</span>
                        <span className="text-xs font-mono">
                          {vendorChains.length} <span className="text-muted-foreground">({pct}%)</span>
                        </span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${pct}%`, background: colors[vendor] || "#6b7280" }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
            <div className="mt-3 edu-callout text-xs">
              <strong>51% of QSR chains have NO CMP.</strong> This is a major gap — without a consent management platform, these chains cannot track, honor, or document user privacy preferences at scale.
            </div>
          </div>
        </div>

        {/* Geo comparison */}
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <h2 className="text-sm font-semibold mb-4">Geographic Perspective Comparison</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <GeoColumn
              geo="🏖️ California"
              law="CCPA/CPRA"
              items={[
                { label: "Consent banner shown", value: stats.caStats.bannerDetected, total: stats.total },
                { label: '"Do Not Sell" link', value: stats.caStats.doNotSell, total: stats.total },
                { label: "Consumer rights portal", value: stats.caStats.dsarPresent, total: stats.total },
              ]}
              callout="California residents have the strongest US privacy rights. 49% of chains show a 'Do Not Sell' link to CA users."
            />
            <GeoColumn
              geo="🇪🇺 European Union"
              law="GDPR"
              items={[
                { label: "GDPR consent banner", value: stats.euStats.bannerDetected, total: stats.total },
                { label: "Accept/Reject options", value: stats.euStats.gdprBanner, total: stats.total },
                { label: "EU-specific policy page", value: stats.euStats.euSpecificPage, total: stats.total },
              ]}
              callout="Most US QSR chains don't operate EU-facing sites. EU users are typically redirected to country-specific domains."
            />
            <GeoColumn
              geo="🍑 Georgia (US)"
              law="None"
              items={[
                { label: "Cookie banner shown", value: stats.gaStats.bannerDetected, total: stats.total },
                { label: '"Do Not Sell" shown to GA', value: stats.gaStats.doNotSellShown, total: stats.total },
                { label: '"Privacy Choices" icon', value: stats.gaStats.privacyIconShown, total: stats.total },
              ]}
              callout="Georgia has no state privacy law. Only 8 chains show CCPA opt-outs to GA users — those using a universal approach."
            />
          </div>
        </div>

        {/* Category breakdown */}
        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <h2 className="text-sm font-semibold mb-4">Privacy Maturity by Food Category</h2>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th className="text-right">Chains</th>
                  <th className="text-right">Best in Class</th>
                  <th className="text-right">Strong</th>
                  <th className="text-right">Basic</th>
                  <th className="text-right">Minimal</th>
                  <th className="text-right">Has CMP</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(stats.byCategory)
                  .sort((a, b) => b[1].length - a[1].length)
                  .map(([cat, catChains]) => {
                    const t1 = catChains.filter(c => c.privacy_tier === "tier1_best_in_class").length;
                    const t2 = catChains.filter(c => c.privacy_tier === "tier2_strong").length;
                    const t3 = catChains.filter(c => c.privacy_tier === "tier3_basic").length;
                    const t4 = catChains.filter(c => c.privacy_tier === "tier4_minimal").length;
                    const hasCMP = catChains.filter(c => c.cmp_vendor !== "None" && c.cmp_vendor !== "Unknown").length;
                    return (
                      <tr key={cat}>
                        <td className="font-medium text-xs">{cat}</td>
                        <td className="text-right text-xs font-mono">{catChains.length}</td>
                        <td className="text-right text-xs text-green-600">{t1 || "—"}</td>
                        <td className="text-right text-xs text-blue-600">{t2 || "—"}</td>
                        <td className="text-right text-xs text-amber-600">{t3 || "—"}</td>
                        <td className="text-right text-xs text-red-500">{t4 || "—"}</td>
                        <td className="text-right text-xs">{hasCMP}/{catChains.length}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Notable outliers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <ShieldCheck size={15} className="text-green-500" /> Best in Class Leaders
            </h3>
            <div className="space-y-1.5">
              {(stats.byTier["tier1_best_in_class"] || []).slice(0, 8).map(c => (
                <Link key={c.slug} href={`/chain/${c.slug}`} className="flex items-center justify-between py-1 hover:text-primary text-sm no-underline text-foreground group">
                  <span>{c.name}</span>
                  <span className="text-xs text-muted-foreground group-hover:text-primary">OneTrust → {c.cmp_vendor}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <AlertTriangle size={15} className="text-red-500" /> Chains Needing Attention
            </h3>
            <div className="space-y-1.5">
              {(stats.byTier["tier4_minimal"] || []).slice(0, 8).map(c => (
                <Link key={c.slug} href={`/chain/${c.slug}`} className="flex items-center justify-between py-1 hover:text-primary text-sm no-underline text-foreground group">
                  <span>{c.name}</span>
                  <span className="text-xs text-red-400">No CMP · No DNS</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function MetricCard({ value, label, sub, color }: { value: string; label: string; sub: string; color: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className={`text-2xl font-bold ${color} mb-0.5`}>{value}</div>
      <div className="text-xs font-medium text-foreground">{label}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}

function GeoColumn({ geo, law, items, callout }: {
  geo: string; law: string;
  items: { label: string; value: number; total: number }[];
  callout: string;
}) {
  return (
    <div>
      <div className="mb-3">
        <h3 className="text-sm font-semibold">{geo}</h3>
        <span className="text-xs text-muted-foreground font-mono">{law}</span>
      </div>
      <div className="space-y-3 mb-3">
        {items.map((item, i) => (
          <div key={i}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">{item.label}</span>
              <span className="text-xs font-mono font-bold">{item.value}/{item.total}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill bg-primary"
                style={{ width: `${Math.round(item.value / item.total * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground italic">{callout}</p>
    </div>
  );
}
