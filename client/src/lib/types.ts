import { createContext, useContext } from "react";

export interface GeoData {
  homepage_screenshot: string | null;
  privacy_screenshot: string | null;
  banner_detected: boolean;
  do_not_sell?: boolean;
  dsar_url?: string;
  notes?: string;
  banner_text?: string;
  banner_type?: string;
  cookie_categories?: boolean;
  gdpr_rights?: boolean;
  eu_specific_page?: boolean;
  cmp_vendor?: string;
  do_not_sell_shown?: boolean;
  privacy_icon_shown?: boolean;
  footer_privacy_links?: string[];
}

export interface ChainData {
  rank: number;
  name: string;
  slug: string;
  url: string;
  category: string;
  privacy_tier: string;
  privacy_tier_label: string;
  privacy_tier_color: string;
  cmp_vendor: string;
  has_cookie_banner: string;
  has_preference_center: string;
  privacy_policy_url: string;
  ccpa_rights: string;
  gdpr_mentioned: string;
  dsar_form_url: string;
  do_not_sell_link: string;
  gpc_support: string;
  compliance_maturity: string;
  notable_findings: string;
  banner_buttons?: string;
  preference_center_categories?: string;
  preference_center_has_reject_all?: boolean;
  preference_center_notes?: string;
  cmp_evidence?: string;
  ca: GeoData;
  eu: GeoData;
  ga: GeoData;
}

export interface AppContextType {
  chains: ChainData[];
  loading: boolean;
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
}

export const AppContext = createContext<AppContextType>({
  chains: [],
  loading: true,
  theme: "light",
  setTheme: () => {},
});

export function useApp() {
  return useContext(AppContext);
}

export const TIER_CONFIG = {
  tier1_best_in_class: {
    label: "Best in Class",
    color: "#22c55e",
    bg: "bg-green-100 dark:bg-green-900/20",
    text: "text-green-700 dark:text-green-400",
    dot: "dot-green",
    description: "Full CMP, CCPA/GDPR compliance, preference center, DSAR portal, GPC support",
  },
  tier2_strong: {
    label: "Strong Compliance",
    color: "#3b82f6",
    bg: "bg-blue-100 dark:bg-blue-900/20",
    text: "text-blue-700 dark:text-blue-400",
    dot: "dot-blue",
    description: "Cookie banner, CCPA rights documented, Do Not Sell link, basic consumer rights",
  },
  tier3_basic: {
    label: "Basic Compliance",
    color: "#f59e0b",
    bg: "bg-amber-100 dark:bg-amber-900/20",
    text: "text-amber-700 dark:text-amber-400",
    dot: "dot-yellow",
    description: "Privacy policy with some CCPA mention, limited or no interactive consent tools",
  },
  tier4_minimal: {
    label: "Minimal / Non-Compliant",
    color: "#ef4444",
    bg: "bg-red-100 dark:bg-red-900/20",
    text: "text-red-700 dark:text-red-400",
    dot: "dot-red",
    description: "No meaningful privacy controls, outdated or missing privacy policy",
  },
} as const;

export const CMP_VENDOR_COLORS: Record<string, string> = {
  "OneTrust": "cmp-onetrust",
  "TrustArc": "cmp-trustarc",
  "Cookiebot": "cmp-cookiebot",
  "CookieYes": "cmp-cookieyes",
  "Osano": "cmp-osano",
  "Ketch": "cmp-ketch",
  "Transcend": "cmp-transcend",
  "BigID": "cmp-bigid",
  "Truyo": "cmp-truyo",
  "Complianz": "cmp-complianz",
  "Termly": "cmp-termly",
  "Clarip": "cmp-clarip",
  "Silktide": "cmp-silktide",
  "Custom": "cmp-custom",
  "None": "cmp-none",
  "Unknown": "cmp-none",
};

export const CATEGORIES = [
  "All",
  "Burger",
  "Chicken",
  "Pizza",
  "Sandwich",
  "Mexican",
  "Snack/Coffee",
  "Snack/Dessert",
  "Asian",
  "Salad/Healthy",
  "Other",
];

export const GEO_CONFIG = {
  ca: {
    label: "California",
    flag: "🏖️",
    code: "CA",
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    description: "CCPA/CPRA applies — strongest US privacy protections",
    law: "CCPA/CPRA",
  },
  eu: {
    label: "European Union",
    flag: "🇪🇺",
    code: "EU",
    color: "text-yellow-600",
    bg: "bg-yellow-50 dark:bg-yellow-900/20",
    description: "GDPR applies — comprehensive consent requirements",
    law: "GDPR",
  },
  ga: {
    label: "Georgia (US)",
    flag: "🍑",
    code: "GA",
    color: "text-green-600",
    bg: "bg-green-50 dark:bg-green-900/20",
    description: "No state privacy law — baseline federal rules only",
    law: "None",
  },
} as const;
