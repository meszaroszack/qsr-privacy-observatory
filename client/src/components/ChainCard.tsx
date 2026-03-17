import { useState } from "react";
import { Link } from "wouter";
import { ChainData, TIER_CONFIG, CMP_VENDOR_COLORS } from "../lib/types";
import { ExternalLink, ShieldCheck, ShieldAlert, Shield, ShieldX, CheckCircle, XCircle } from "lucide-react";

interface Props {
  chain: ChainData;
  view?: "grid" | "table-row";
}

const TIER_ICONS: Record<string, any> = {
  tier1_best_in_class: ShieldCheck,
  tier2_strong: ShieldCheck,
  tier3_basic: Shield,
  tier4_minimal: ShieldX,
};

export default function ChainCard({ chain, view = "grid" }: Props) {
  const tier = TIER_CONFIG[chain.privacy_tier as keyof typeof TIER_CONFIG];
  const TierIcon = TIER_ICONS[chain.privacy_tier] || Shield;
  const cmpClass = CMP_VENDOR_COLORS[chain.cmp_vendor] || "cmp-none";

  const screenshotSrc = chain.ca?.homepage_screenshot || chain.eu?.homepage_screenshot || chain.ga?.homepage_screenshot;
  const [imgError, setImgError] = useState(false);

  if (view === "table-row") {
    return (
      <tr data-testid={`row-chain-${chain.slug}`} className="cursor-pointer hover:bg-accent/30">
        <td className="pl-4">
          <span className="text-xs text-muted-foreground font-mono">#{chain.rank}</span>
        </td>
        <td>
          <Link href={`/chain/${chain.slug}`} className="font-medium text-sm hover:text-primary no-underline">
            {chain.name}
          </Link>
        </td>
        <td>
          <span className="text-xs text-muted-foreground">{chain.category}</span>
        </td>
        <td>
          <span className={`tier-badge ${tier?.bg} ${tier?.text}`}>
            <span className={`status-dot ${tier?.dot}`} />
            {tier?.label || chain.privacy_tier_label}
          </span>
        </td>
        <td>
          <span className={`cmp-chip ${cmpClass}`}>{chain.cmp_vendor}</span>
        </td>
        <td className="text-center">
          {chain.has_cookie_banner === "Yes" ? <CheckCircle size={14} className="text-green-500 mx-auto" /> : <XCircle size={14} className="text-muted-foreground mx-auto" />}
        </td>
        <td className="text-center">
          {chain.ccpa_rights === "Yes" ? <CheckCircle size={14} className="text-green-500 mx-auto" /> : <XCircle size={14} className="text-muted-foreground mx-auto" />}
        </td>
        <td className="text-center">
          {chain.do_not_sell_link === "Yes" ? <CheckCircle size={14} className="text-green-500 mx-auto" /> : <XCircle size={14} className="text-muted-foreground mx-auto" />}
        </td>
        <td>
          <Link href={`/chain/${chain.slug}`} className="text-xs text-primary hover:underline no-underline">
            View →
          </Link>
        </td>
      </tr>
    );
  }

  return (
    <Link href={`/chain/${chain.slug}`} className="no-underline">
      <div className="chain-card bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 cursor-pointer" data-testid={`card-chain-${chain.slug}`}>
        {/* Screenshot preview */}
        <div className="relative h-36 bg-accent/30 overflow-hidden">
          {screenshotSrc && !imgError ? (
            <img
              src={screenshotSrc}
              alt={`${chain.name} website screenshot`}
              className="w-full h-full object-cover object-top"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-2xl font-bold text-muted-foreground/30">
                {chain.name.slice(0, 2).toUpperCase()}
              </div>
            </div>
          )}
          {/* Tier badge overlay */}
          <div className="absolute top-2 right-2">
            <span className={`tier-badge text-xs ${tier?.bg} ${tier?.text}`} style={{backdropFilter: 'blur(8px)'}}>
              <span className={`status-dot ${tier?.dot}`} />
              {tier?.label}
            </span>
          </div>
          {/* Rank badge */}
          <div className="absolute top-2 left-2">
            <span className="text-xs font-mono bg-black/40 text-white px-2 py-0.5 rounded backdrop-blur-sm">
              #{chain.rank}
            </span>
          </div>
        </div>

        {/* Card body */}
        <div className="p-3.5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className="font-semibold text-sm text-foreground leading-tight">{chain.name}</h3>
              <span className="text-xs text-muted-foreground">{chain.category}</span>
            </div>
            <span className={`cmp-chip flex-shrink-0 ${cmpClass}`}>{chain.cmp_vendor}</span>
          </div>

          {/* Privacy signals row */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            <PrivacySignal active={chain.has_cookie_banner === "Yes"} label="Banner" />
            <PrivacySignal active={chain.ccpa_rights === "Yes"} label="CCPA" />
            <PrivacySignal active={chain.gdpr_mentioned === "Yes"} label="GDPR" />
            <PrivacySignal active={chain.do_not_sell_link === "Yes"} label="DNS" title="Do Not Sell" />
            <PrivacySignal active={chain.gpc_support === "Yes"} label="GPC" title="Global Privacy Control" />
          </div>
        </div>
      </div>
    </Link>
  );
}

function PrivacySignal({ active, label, title }: { active: boolean; label: string; title?: string }) {
  return (
    <span
      title={title || label}
      className={`text-[10px] font-mono font-medium px-1.5 py-0.5 rounded ${
        active
          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
          : "bg-muted text-muted-foreground line-through"
      }`}
    >
      {label}
    </span>
  );
}
