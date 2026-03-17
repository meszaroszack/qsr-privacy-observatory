import { useState } from "react";
import { ChainData, GeoData, GEO_CONFIG } from "../lib/types";
import { ZoomIn, X, ExternalLink, AlertCircle } from "lucide-react";

interface Props {
  chain: ChainData;
  defaultGeo?: "ca" | "eu" | "ga";
}

type GeoKey = "ca" | "eu" | "ga";

export default function ScreenshotViewer({ chain, defaultGeo = "ca" }: Props) {
  const [activeGeo, setActiveGeo] = useState<GeoKey>(defaultGeo);
  const [activeType, setActiveType] = useState<"homepage" | "privacy">("homepage");
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const geoData = chain[activeGeo] as GeoData;
  const geoConfig = GEO_CONFIG[activeGeo];
  const screenshotSrc = activeType === "homepage" ? geoData.homepage_screenshot : geoData.privacy_screenshot;
  const imgKey = `${activeGeo}-${activeType}`;

  const geos: GeoKey[] = ["ca", "eu", "ga"];

  return (
    <div>
      {/* Geo tabs */}
      <div className="flex gap-1 mb-3 flex-wrap">
        {geos.map(geo => {
          const cfg = GEO_CONFIG[geo];
          const data = chain[geo] as GeoData;
          const hasScreenshot = data.homepage_screenshot || data.privacy_screenshot;
          return (
            <button
              key={geo}
              onClick={() => { setActiveGeo(geo); setActiveType("homepage"); }}
              data-testid={`button-geo-${geo}`}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                activeGeo === geo
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
              } ${!hasScreenshot ? "opacity-50" : ""}`}
            >
              <span>{cfg.flag}</span>
              <span>{cfg.label}</span>
              <span className={`text-[10px] font-mono ${activeGeo === geo ? "text-primary" : "text-muted-foreground"}`}>
                {cfg.law}
              </span>
              {data.banner_detected && (
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" title="Banner detected" />
              )}
            </button>
          );
        })}
      </div>

      {/* Type tabs */}
      <div className="flex gap-1 mb-3">
        {(["homepage", "privacy"] as const).map(type => (
          <button
            key={type}
            onClick={() => setActiveType(type)}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors border ${
              activeType === type
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {type === "homepage" ? "🏠 Homepage" : "📄 Privacy Page"}
          </button>
        ))}
      </div>

      {/* Context callout */}
      <div className={`edu-callout ${activeGeo === 'ca' ? '' : activeGeo === 'eu' ? '' : 'warning'} mb-3 text-xs`}>
        <strong>{geoConfig.flag} {geoConfig.label} perspective:</strong> {geoConfig.description}
        {activeGeo === 'ca' && (
          <span> · Look for "Do Not Sell", "Your Privacy Choices", and CCPA rights disclosures.</span>
        )}
        {activeGeo === 'eu' && (
          <span> · Look for "Accept All"/"Reject All" buttons and granular cookie categories under GDPR.</span>
        )}
        {activeGeo === 'ga' && (
          <span> · Georgia has no state privacy law — compare what users here see vs California users.</span>
        )}
      </div>

      {/* Screenshot */}
      <div className="relative bg-accent/20 rounded-xl border border-border overflow-hidden min-h-[200px]">
        {screenshotSrc && !imgError[imgKey] ? (
          <>
            <img
              src={screenshotSrc}
              alt={`${chain.name} ${activeType} screenshot from ${activeGeo.toUpperCase()} perspective`}
              className="w-full rounded-xl screenshot-img cursor-zoom-in"
              onClick={() => setLightboxSrc(screenshotSrc)}
              onError={() => setImgError(prev => ({ ...prev, [imgKey]: true }))}
            />
            <button
              onClick={() => setLightboxSrc(screenshotSrc)}
              className="absolute top-3 right-3 p-1.5 rounded-md bg-black/40 text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
              data-testid={`button-zoom-${imgKey}`}
            >
              <ZoomIn size={14} />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 gap-2 text-muted-foreground">
            <AlertCircle size={24} />
            <p className="text-sm">Screenshot not available</p>
            <p className="text-xs">Site may use anti-bot protection or JavaScript-heavy rendering</p>
            {chain.url && (
              <a href={chain.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary flex items-center gap-1 hover:underline mt-1">
                Visit live site <ExternalLink size={10} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Geo-specific findings */}
      <GeoFindings geo={activeGeo} geoData={geoData} />

      {/* Lightbox */}
      {lightboxSrc && (
        <div className="modal-overlay" onClick={() => setLightboxSrc(null)}>
          <div className="relative max-w-6xl w-full" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setLightboxSrc(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 p-2"
            >
              <X size={24} />
            </button>
            <img src={lightboxSrc} alt="Full size screenshot" className="w-full rounded-xl max-h-[85vh] object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}

function GeoFindings({ geo, geoData }: { geo: GeoKey; geoData: GeoData }) {
  const findings = [];

  if (geo === "ca") {
    if (geoData.banner_detected) findings.push({ icon: "✅", text: "Cookie consent banner detected on homepage" });
    else findings.push({ icon: "⚠️", text: "No cookie consent banner detected" });
    if (geoData.do_not_sell) findings.push({ icon: "✅", text: '"Do Not Sell or Share My Personal Information" link present' });
    else findings.push({ icon: "❌", text: '"Do Not Sell" link not found — potential CCPA gap' });
    if (geoData.dsar_url) findings.push({ icon: "✅", text: `Consumer Rights portal available`, extra: geoData.dsar_url });
  }

  if (geo === "eu") {
    if (geoData.banner_detected) findings.push({ icon: "✅", text: `GDPR consent banner detected (${geoData.banner_type || 'present'})` });
    else findings.push({ icon: "⚠️", text: "No GDPR-style consent banner — US site may not serve EU users" });
    if (geoData.cookie_categories) findings.push({ icon: "✅", text: "Granular cookie categories shown (Analytics, Marketing, etc.)" });
    if (geoData.gdpr_rights) findings.push({ icon: "✅", text: "GDPR data subject rights documented in policy" });
    if (geoData.eu_specific_page) findings.push({ icon: "✅", text: "EU/GDPR-specific privacy page found" });
  }

  if (geo === "ga") {
    if (geoData.banner_detected) findings.push({ icon: "ℹ️", text: "Cookie banner shown even to GA users (universal approach)" });
    else findings.push({ icon: "ℹ️", text: "No cookie banner for Georgia users — no GA state law" });
    if (geoData.do_not_sell_shown) findings.push({ icon: "✅", text: "CCPA opt-out shown universally to all US users (incl. GA)" });
    else findings.push({ icon: "ℹ️", text: "CCPA opt-out not shown to GA users — geo-filtered to CA only" });
    if (geoData.privacy_icon_shown) findings.push({ icon: "✅", text: '"Your Privacy Choices" icon visible to GA users' });
  }

  if (geoData.notes) findings.push({ icon: "📝", text: geoData.notes });

  if (findings.length === 0) return null;

  return (
    <div className="mt-3 space-y-1.5">
      {findings.slice(0, 5).map((f, i) => (
        <div key={i} className="flex gap-2 text-xs text-muted-foreground">
          <span className="flex-shrink-0">{f.icon}</span>
          <span>{f.text}</span>
        </div>
      ))}
    </div>
  );
}
