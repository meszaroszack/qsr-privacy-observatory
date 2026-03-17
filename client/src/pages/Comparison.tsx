import { useState, useMemo } from "react";
import { useApp, TIER_CONFIG, CMP_VENDOR_COLORS, GEO_CONFIG } from "../lib/types";
import Layout from "../components/Layout";
import { Search, X, CheckCircle, XCircle } from "lucide-react";

export default function ComparisonPage() {
  const { chains } = useApp();
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [activeGeo, setActiveGeo] = useState<"ca" | "eu" | "ga">("ca");

  const results = useMemo(() =>
    chains.filter(c =>
      search.length > 1 && (
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.category.toLowerCase().includes(search.toLowerCase())
      )
    ).slice(0, 8),
    [chains, search]
  );

  const selectedChains = chains.filter(c => selected.includes(c.slug));

  const addChain = (slug: string) => {
    if (!selected.includes(slug) && selected.length < 4) {
      setSelected(prev => [...prev, slug]);
      setSearch("");
    }
  };

  const removeChain = (slug: string) => {
    setSelected(prev => prev.filter(s => s !== slug));
  };

  const geoConfig = GEO_CONFIG[activeGeo];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="mb-6">
          <h1 className="text-xl font-bold mb-1">Side-by-Side Comparison</h1>
          <p className="text-sm text-muted-foreground">Compare up to 4 chains across privacy signals and geo perspectives.</p>
        </div>

        {/* Chain selector */}
        <div className="bg-card border border-border rounded-xl p-4 mb-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedChains.map(c => {
              const tier = TIER_CONFIG[c.privacy_tier as keyof typeof TIER_CONFIG];
              return (
                <div key={c.slug} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${tier?.bg} ${tier?.text} text-sm`}>
                  <span className={`status-dot ${tier?.dot}`} />
                  <span className="font-medium">{c.name}</span>
                  <button onClick={() => removeChain(c.slug)} className="ml-1 hover:opacity-70">
                    <X size={12} />
                  </button>
                </div>
              );
            })}
            {selected.length < 4 && (
              <div className="relative">
                <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder={selected.length === 0 ? "Search chains to compare..." : "Add another chain..."}
                  className="h-8 pl-8 pr-3 text-sm bg-accent/50 border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary w-64"
                  data-testid="input-compare-search"
                />
                {results.length > 0 && (
                  <div className="absolute top-full mt-1 left-0 w-72 bg-card border border-border rounded-xl shadow-lg z-20 overflow-hidden">
                    {results.map(c => (
                      <button
                        key={c.slug}
                        onClick={() => addChain(c.slug)}
                        className="w-full flex items-center justify-between px-3 py-2 hover:bg-accent text-sm text-left"
                        disabled={selected.includes(c.slug)}
                      >
                        <span>{c.name}</span>
                        <span className="text-xs text-muted-foreground">{c.category}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <p className="text-xs text-muted-foreground">Select 2-4 chains to compare · {selected.length}/4 selected</p>
        </div>

        {selectedChains.length >= 2 ? (
          <>
            {/* Geo selector */}
            <div className="flex gap-2 mb-6">
              {(["ca", "eu", "ga"] as const).map(geo => {
                const cfg = GEO_CONFIG[geo];
                return (
                  <button
                    key={geo}
                    onClick={() => setActiveGeo(geo)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                      activeGeo === geo ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    {cfg.flag} {cfg.label}
                    <span className="text-xs font-mono opacity-70">{cfg.law}</span>
                  </button>
                );
              })}
            </div>

            {/* Comparison grid */}
            <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${selectedChains.length}, 1fr)` }}>
              {selectedChains.map(chain => {
                const tier = TIER_CONFIG[chain.privacy_tier as keyof typeof TIER_CONFIG];
                const cmpClass = CMP_VENDOR_COLORS[chain.cmp_vendor] || "cmp-none";
                const geoData = chain[activeGeo];
                const screenshotSrc = geoData.homepage_screenshot;

                return (
                  <div key={chain.slug} className="bg-card border border-border rounded-xl overflow-hidden">
                    {/* Header */}
                    <div className="p-4 border-b border-border">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-sm">{chain.name}</h3>
                        <button onClick={() => removeChain(chain.slug)} className="text-muted-foreground hover:text-foreground">
                          <X size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`tier-badge text-xs ${tier?.bg} ${tier?.text}`}>
                          <span className={`status-dot ${tier?.dot}`} />
                          {tier?.label}
                        </span>
                        <span className={`cmp-chip ${cmpClass}`}>{chain.cmp_vendor}</span>
                      </div>
                    </div>

                    {/* Screenshot */}
                    <div className="h-32 bg-accent/20 overflow-hidden">
                      {screenshotSrc ? (
                        <img src={screenshotSrc} alt={chain.name} className="w-full h-full object-cover object-top" />
                      ) : (
                        <div className="flex items-center justify-center h-full text-muted-foreground text-xs">No screenshot</div>
                      )}
                    </div>

                    {/* Signals */}
                    <div className="p-4 space-y-2">
                      <p className="text-[10px] font-semibold uppercase text-muted-foreground mb-2">
                        {geoConfig.flag} {geoConfig.label} Perspective
                      </p>
                      <CompRow label="Banner" value={geoData.banner_detected ? "Yes" : "No"} />
                      {activeGeo === "ca" && (
                        <>
                          <CompRow label="Do Not Sell" value={(geoData as any).do_not_sell ? "Yes" : "No"} />
                          <CompRow label="DSAR Portal" value={(geoData as any).dsar_url ? "Yes" : "No"} />
                        </>
                      )}
                      {activeGeo === "eu" && (
                        <>
                          <CompRow label="Cookie Categories" value={(geoData as any).cookie_categories ? "Yes" : "No"} />
                          <CompRow label="GDPR Rights Page" value={(geoData as any).gdpr_rights ? "Yes" : "No"} />
                        </>
                      )}
                      {activeGeo === "ga" && (
                        <>
                          <CompRow label="DNS Shown to GA" value={(geoData as any).do_not_sell_shown ? "Yes" : "No"} />
                          <CompRow label="Privacy Icon" value={(geoData as any).privacy_icon_shown ? "Yes" : "No"} />
                        </>
                      )}
                      <div className="border-t border-border pt-2 mt-2">
                        <CompRow label="CCPA Rights" value={chain.ccpa_rights} />
                        <CompRow label="GDPR Mentioned" value={chain.gdpr_mentioned} />
                        <CompRow label="GPC Support" value={chain.gpc_support} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Side by side privacy policy comparison */}
            <div className="mt-6 bg-card border border-border rounded-xl p-5">
              <h2 className="text-sm font-semibold mb-4">Privacy Signal Matrix</h2>
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Signal</th>
                      {selectedChains.map(c => <th key={c.slug}>{c.name}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: "Cookie Banner", key: "has_cookie_banner" },
                      { label: "Preference Center", key: "has_preference_center" },
                      { label: "CCPA Rights", key: "ccpa_rights" },
                      { label: "Do Not Sell Link", key: "do_not_sell_link" },
                      { label: "GPC Support", key: "gpc_support" },
                      { label: "GDPR Mentioned", key: "gdpr_mentioned" },
                    ].map(row => (
                      <tr key={row.key}>
                        <td className="text-xs font-medium">{row.label}</td>
                        {selectedChains.map(c => (
                          <td key={c.slug} className="text-center">
                            {(c as any)[row.key] === "Yes"
                              ? <CheckCircle size={14} className="text-green-500 mx-auto" />
                              : <XCircle size={14} className="text-muted-foreground mx-auto" />}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-20 text-muted-foreground bg-card border border-border rounded-xl">
            <div className="text-4xl mb-3">⚖️</div>
            <p className="font-medium text-foreground mb-1">Select chains to compare</p>
            <p className="text-sm">Search for 2-4 chains above to see them side by side</p>
            <div className="flex justify-center gap-3 mt-4 flex-wrap">
              {["McDonald's", "Burger King", "Chick-fil-A", "Chipotle"].map(name => {
                const c = chains.find(ch => ch.name === name);
                return c ? (
                  <button
                    key={name}
                    onClick={() => addChain(c.slug)}
                    className="px-3 py-1.5 text-xs border border-border rounded-lg hover:border-primary hover:text-primary transition-colors"
                  >
                    + {name}
                  </button>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

function CompRow({ label, value }: { label: string; value: string | boolean }) {
  const isYes = value === "Yes" || value === true;
  const isNo = value === "No" || value === false;
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={`flex items-center gap-1 text-xs font-medium ${isYes ? "text-green-600" : isNo ? "text-muted-foreground" : "text-amber-600"}`}>
        {isYes ? <CheckCircle size={10} /> : isNo ? <XCircle size={10} /> : null}
        {String(value)}
      </span>
    </div>
  );
}
