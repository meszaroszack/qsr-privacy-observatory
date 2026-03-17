import { useParams, Link } from "wouter";
import { useApp, TIER_CONFIG, CMP_VENDOR_COLORS, GEO_CONFIG } from "../lib/types";
import Layout from "../components/Layout";
import ScreenshotViewer from "../components/ScreenshotViewer";
import { ArrowLeft, ExternalLink, CheckCircle, XCircle, HelpCircle, ShieldCheck, ShieldX, ChevronRight } from "lucide-react";

export default function ChainDetailPage() {
  const params = useParams<{ slug: string }>();
  const { chains } = useApp();
  const chain = chains.find(c => c.slug === params.slug);

  if (!chain) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-64 gap-4">
          <p className="text-muted-foreground">Chain not found.</p>
          <Link href="/" className="text-primary hover:underline">← Back to Observatory</Link>
        </div>
      </Layout>
    );
  }

  const tier = TIER_CONFIG[chain.privacy_tier as keyof typeof TIER_CONFIG];
  const cmpClass = CMP_VENDOR_COLORS[chain.cmp_vendor] || "cmp-none";

  // Find adjacent chains for navigation
  const idx = chains.findIndex(c => c.slug === chain.slug);
  const prev = idx > 0 ? chains[idx - 1] : null;
  const next = idx < chains.length - 1 ? chains[idx + 1] : null;

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
          <Link href="/" className="hover:text-foreground flex items-center gap-1 no-underline">
            <ArrowLeft size={12} /> Observatory
          </Link>
          <ChevronRight size={12} />
          <span className="text-foreground">{chain.name}</span>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <h1 className="text-xl font-bold text-foreground">{chain.name}</h1>
              <span className={`tier-badge ${tier?.bg} ${tier?.text}`}>
                <span className={`status-dot ${tier?.dot}`} />
                {tier?.label}
              </span>
              <span className={`cmp-chip ${cmpClass}`}>{chain.cmp_vendor}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
              <span>#{chain.rank} by US sales</span>
              <span>·</span>
              <span>{chain.category}</span>
              <span>·</span>
              <a href={chain.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline text-xs">
                {chain.url.replace('https://', '').replace('www.', '')}
                <ExternalLink size={10} />
              </a>
            </div>
          </div>

          {/* Nav prev/next */}
          <div className="flex gap-2 flex-shrink-0">
            {prev && (
              <Link href={`/chain/${prev.slug}`} className="flex items-center gap-1 px-3 py-1.5 text-xs border border-border rounded-lg hover:border-primary/30 hover:text-foreground text-muted-foreground no-underline transition-colors">
                ← #{prev.rank}
              </Link>
            )}
            {next && (
              <Link href={`/chain/${next.slug}`} className="flex items-center gap-1 px-3 py-1.5 text-xs border border-border rounded-lg hover:border-primary/30 hover:text-foreground text-muted-foreground no-underline transition-colors">
                #{next.rank} →
              </Link>
            )}
          </div>
        </div>

        {/* Privacy tier callout */}
        <div className={`edu-callout ${chain.privacy_tier === 'tier1_best_in_class' ? 'success' : chain.privacy_tier === 'tier4_minimal' ? 'danger' : chain.privacy_tier === 'tier3_basic' ? 'warning' : ''} mb-6`}>
          <div className="flex items-start gap-3">
            <div>
              <p className="text-sm font-semibold text-foreground mb-0.5">{tier?.label} — {chain.compliance_maturity} Maturity</p>
              <p className="text-xs text-muted-foreground">{tier?.description}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Screenshots */}
          <div className="lg:col-span-3">
            <div className="bg-card border border-border rounded-xl p-4">
              <h2 className="text-sm font-semibold mb-3 flex items-center gap-2">
                📸 Screenshots by Geography
                <span className="text-xs font-normal text-muted-foreground">(click to enlarge)</span>
              </h2>
              <ScreenshotViewer chain={chain} />
            </div>
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Privacy Signals */}
            <div className="bg-card border border-border rounded-xl p-4">
              <h2 className="text-sm font-semibold mb-3">Privacy Signals</h2>
              <div className="space-y-2">
                <SignalRow label="Cookie Consent Banner" value={chain.has_cookie_banner} />
                <SignalRow label="Preference Center" value={chain.has_preference_center} />
                <SignalRow label="CCPA Rights Disclosed" value={chain.ccpa_rights} />
                <SignalRow label="GDPR Mentioned" value={chain.gdpr_mentioned} />
                <SignalRow label="Do Not Sell Link" value={chain.do_not_sell_link} />
                <SignalRow label="GPC / Opt-Out Signals" value={chain.gpc_support} />
                <SignalRow label="DSAR / Consumer Rights Form" value={chain.dsar_form_url ? "Yes" : "No"} />
              </div>
            </div>

            {/* CMP Tech */}
            <div className="bg-card border border-border rounded-xl p-4">
              <h2 className="text-sm font-semibold mb-3">Consent Technology</h2>
              <div className="flex items-center gap-3 mb-3">
                <span className={`cmp-chip text-sm ${cmpClass}`}>{chain.cmp_vendor}</span>
                <span className="text-xs text-muted-foreground">
                  {chain.cmp_vendor === "OneTrust" && "Enterprise CMP — industry standard"}
                  {chain.cmp_vendor === "TrustArc" && "Established compliance platform"}
                  {chain.cmp_vendor === "Cookiebot" && "Mid-market cookie management"}
                  {chain.cmp_vendor === "CookieYes" && "SMB-focused consent solution"}
                  {chain.cmp_vendor === "Osano" && "Privacy management platform"}
                  {chain.cmp_vendor === "Ketch" && "Modern programmatic privacy platform"}
                  {chain.cmp_vendor === "Transcend" && "Data privacy infrastructure"}
                  {chain.cmp_vendor === "BigID" && "Enterprise data intelligence & privacy"}
                  {chain.cmp_vendor === "Truyo" && "Automated privacy rights management"}
                  {chain.cmp_vendor === "Complianz" && "WordPress-native consent solution"}
                  {chain.cmp_vendor === "Termly" && "SMB compliance & consent platform"}
                  {chain.cmp_vendor === "Clarip" && "AI-powered privacy compliance"}
                  {chain.cmp_vendor === "Silktide" && "Web accessibility & compliance"}
                  {chain.cmp_vendor === "Custom" && "Proprietary or in-house solution"}
                  {chain.cmp_vendor === "None" && "No CMP detected"}
                  {chain.cmp_vendor === "Unknown" && "Could not determine vendor"}
                </span>
              </div>
              {chain.cmp_evidence && (
                <p className="text-xs text-muted-foreground mb-3 italic">{chain.cmp_evidence}</p>
              )}
              {chain.cmp_vendor === "None" && (
                <div className="edu-callout danger text-xs">
                  No CMP detected means consent preferences cannot be tracked or respected programmatically. This is a significant compliance gap for multi-state US laws.
                </div>
              )}

              {/* Preference Center Detail */}
              {chain.has_preference_center && (
                <div className="mt-3 border-t border-border pt-3">
                  <p className="text-xs font-semibold mb-2">Preference Center</p>
                  {chain.banner_buttons && (() => {
                    try {
                      const btns: string[] = JSON.parse(chain.banner_buttons!);
                      return (
                        <div className="mb-2">
                          <span className="text-xs text-muted-foreground">Banner buttons: </span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {btns.map((b, i) => (
                              <span key={i} className="inline-block px-2 py-0.5 bg-muted rounded text-xs font-mono">{b}</span>
                            ))}
                          </div>
                        </div>
                      );
                    } catch { return null; }
                  })()}
                  {chain.preference_center_categories && (() => {
                    try {
                      const cats: string[] = JSON.parse(chain.preference_center_categories!);
                      return (
                        <div className="mb-2">
                          <span className="text-xs text-muted-foreground">Consent categories: </span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {cats.map((c, i) => (
                              <span key={i} className="inline-block px-2 py-0.5 bg-accent rounded text-xs">{c}</span>
                            ))}
                          </div>
                        </div>
                      );
                    } catch { return null; }
                  })()}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-muted-foreground">Reject All option:</span>
                    <span className={`text-xs font-semibold ${chain.preference_center_has_reject_all ? 'text-green-500' : 'text-red-500'}`}>
                      {chain.preference_center_has_reject_all ? '✓ Yes' : '✗ No'}
                    </span>
                  </div>
                  {chain.preference_center_notes && (
                    <p className="text-xs text-muted-foreground italic">{chain.preference_center_notes}</p>
                  )}
                </div>
              )}
            </div>

            {/* Links */}
            <div className="bg-card border border-border rounded-xl p-4">
              <h2 className="text-sm font-semibold mb-3">Key Links</h2>
              <div className="space-y-2">
                {chain.privacy_policy_url && (
                  <LinkRow label="Privacy Policy" url={chain.privacy_policy_url} />
                )}
                {chain.dsar_form_url && chain.dsar_form_url.startsWith('http') && (
                  <LinkRow label="Consumer Rights / DSAR" url={chain.dsar_form_url} />
                )}
                <LinkRow label="Website" url={chain.url} />
              </div>
            </div>
          </div>
        </div>

        {/* Notable Findings */}
        {chain.notable_findings && (
          <div className="mt-6 bg-card border border-border rounded-xl p-4">
            <h2 className="text-sm font-semibold mb-2">Research Findings</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{chain.notable_findings}</p>
          </div>
        )}

        {/* Geo comparison table */}
        <div className="mt-6 bg-card border border-border rounded-xl p-4">
          <h2 className="text-sm font-semibold mb-3">Geographic Comparison</h2>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Perspective</th>
                  <th>Applicable Law</th>
                  <th className="text-center">Consent Banner</th>
                  <th className="text-center">Opt-Out Present</th>
                  <th>Key Observation</th>
                </tr>
              </thead>
              <tbody>
                {(["ca", "eu", "ga"] as const).map(geo => {
                  const cfg = GEO_CONFIG[geo];
                  const geoData = chain[geo];
                  return (
                    <tr key={geo}>
                      <td>
                        <span className="flex items-center gap-1.5 font-medium text-xs">
                          {cfg.flag} {cfg.label}
                        </span>
                      </td>
                      <td>
                        <span className="font-mono text-xs text-muted-foreground">{cfg.law}</span>
                      </td>
                      <td className="text-center">
                        {geoData.banner_detected
                          ? <CheckCircle size={14} className="text-green-500 mx-auto" />
                          : <XCircle size={14} className="text-muted-foreground mx-auto" />}
                      </td>
                      <td className="text-center">
                        {geo === 'ca' && (geoData.do_not_sell
                          ? <CheckCircle size={14} className="text-green-500 mx-auto" />
                          : <XCircle size={14} className="text-muted-foreground mx-auto" />)}
                        {geo === 'eu' && (geoData.cookie_categories
                          ? <CheckCircle size={14} className="text-green-500 mx-auto" />
                          : <XCircle size={14} className="text-muted-foreground mx-auto" />)}
                        {geo === 'ga' && (geoData.do_not_sell_shown
                          ? <CheckCircle size={14} className="text-green-500 mx-auto" />
                          : <span className="text-xs text-muted-foreground">N/A</span>)}
                      </td>
                      <td className="text-xs text-muted-foreground max-w-xs">
                        {geoData.notes ? geoData.notes.slice(0, 120) + (geoData.notes.length > 120 ? "…" : "") : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function SignalRow({ label, value }: { label: string; value: string }) {
  const isYes = value === "Yes";
  const isNo = value === "No";
  const isUnknown = !isYes && !isNo;
  return (
    <div className="flex items-center justify-between py-1 border-b border-border/50 last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={`flex items-center gap-1 text-xs font-medium ${isYes ? "text-green-600" : isNo ? "text-muted-foreground" : "text-amber-600"}`}>
        {isYes ? <CheckCircle size={12} /> : isNo ? <XCircle size={12} /> : <HelpCircle size={12} />}
        {value}
      </span>
    </div>
  );
}

function LinkRow({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between py-1.5 px-2.5 rounded-lg hover:bg-accent/50 group border border-border/50 no-underline"
    >
      <span className="text-xs font-medium text-foreground">{label}</span>
      <div className="flex items-center gap-1 text-xs text-muted-foreground group-hover:text-primary transition-colors">
        <span className="max-w-[140px] truncate">{url.replace('https://', '').replace('www.', '').split('/')[0]}</span>
        <ExternalLink size={10} />
      </div>
    </a>
  );
}
