import Layout from "../components/Layout";
import { BookOpen, Shield, Globe, Flag, Cookie, Eye, FileText, Settings, AlertCircle, CheckCircle, Users, Database } from "lucide-react";

export default function EducationPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        <div className="mb-6">
          <h1 className="text-xl font-bold mb-1">Privacy Program Education</h1>
          <p className="text-sm text-muted-foreground">
            A field guide to understanding consumer-facing privacy programs — what they are, how to evaluate them, and what the differences mean for real users.
          </p>
        </div>

        {/* Nav pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["What is a CMP?", "CCPA vs GDPR", "Privacy Tiers", "Cookie Banners", "Consumer Rights", "Geo Differences", "Red Flags"].map(t => (
            <a key={t} href={`#${t.toLowerCase().replace(/[^a-z]/g, '-')}`} className="filter-pill no-underline">
              {t}
            </a>
          ))}
        </div>

        <div className="space-y-10">
          {/* What is a CMP */}
          <Section id="what-is-a-cmp-" icon={<Settings size={18} />} title="What is a Consent Management Platform (CMP)?">
            <p>A Consent Management Platform (CMP) is software that manages how websites collect and store user consent for cookies and data processing. When you see a cookie banner on a website asking if you accept "Necessary," "Analytics," and "Marketing" cookies — that's a CMP at work.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <VendorCard name="OneTrust" color="#FF8300" desc="The market leader used by Fortune 500 companies. Powers privacy rights portals, cookie consent banners, and DSAR workflows. 17 of 98 QSR chains use OneTrust." />
              <VendorCard name="TrustArc" color="#0073BB" desc="Established compliance platform used by large enterprises for cross-framework compliance (CCPA, GDPR, LGPD). Rarer in the QSR space." />
              <VendorCard name="Cookiebot / CookieYes" color="#1E85BE" desc="Mid-market solutions common among smaller chains. Handles cookie scanning, categorization, and consent recording." />
              <VendorCard name="Custom / None" color="#6b7280" desc="51% of QSR chains have no CMP. This creates significant compliance risk as consent cannot be tracked, honored, or documented programmatically." />
            </div>
            <div className="edu-callout mt-4 text-sm">
              <strong>Why it matters for CMP professionals:</strong> A well-configured CMP like OneTrust handles consent string generation (IAB TCF), cookie categorization, preference recording, and downstream signal propagation to ad platforms like Google Ads and Meta. Without one, consent claimed in a privacy policy cannot be operationalized.
            </div>
          </Section>

          {/* CCPA vs GDPR */}
          <Section id="ccpa-vs-gdpr" icon={<Globe size={18} />} title="CCPA/CPRA vs GDPR — What Each Law Requires">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <LawCard
                name="CCPA / CPRA"
                flag="🇺🇸"
                jurisdiction="California, USA"
                rights={["Right to Know", "Right to Delete", "Right to Correct", "Right to Opt-Out (Do Not Sell)", "Right to Limit Sensitive PI Use", "Right of Non-Discrimination"]}
                website_requirements={["Privacy policy with specific disclosures", '"Do Not Sell or Share My Personal Information" link', "Two or more methods for submitting requests", "Respond within 45 days", "Honor Global Privacy Control (GPC)"]}
                key_note="CPRA (effective Jan 2023) expanded CCPA significantly, adding a new 'Share' right and creating the California Privacy Protection Agency (CPPA) for enforcement."
              />
              <LawCard
                name="GDPR"
                flag="🇪🇺"
                jurisdiction="European Union"
                rights={["Right of Access", "Right to Erasure ('Right to be Forgotten')", "Right to Rectification", "Right to Data Portability", "Right to Object", "Right to Restrict Processing"]}
                website_requirements={["Explicit consent before non-essential cookies", '"Reject All" option must be as easy as "Accept All"', "Granular cookie categories", "GDPR-compliant privacy notice", "Data Protection Officer (if applicable)"]}
                key_note="GDPR requires opt-IN consent for non-essential cookies. US laws (CCPA) generally use opt-OUT models. This is the core difference in banner design."
              />
            </div>
            <ComparisonTable />
          </Section>

          {/* Privacy Tiers */}
          <Section id="privacy-tiers" icon={<Shield size={18} />} title="How We Classify Privacy Program Maturity">
            <p className="text-sm text-muted-foreground mb-4">We evaluated each chain across six dimensions: CMP deployment, cookie banner presence, preference center availability, CCPA rights disclosure, Do Not Sell links, and GPC signal support.</p>
            <div className="space-y-3">
              <TierExplainer
                tier="Best in Class"
                color="#22c55e"
                chains={["Raising Cane's (OneTrust)", "Taco Bell (OneTrust)", "McDonald's (OneTrust)", "Chipotle"]}
                criteria={["Named CMP vendor (OneTrust, TrustArc)", "Granular cookie preference center", "Do Not Sell link present", "Consumer rights/DSAR portal", "GPC signal support", "Both CCPA and GDPR addressed"]}
              />
              <TierExplainer
                tier="Strong Compliance"
                color="#3b82f6"
                chains={["Wendy's", "Domino's", "Subway", "KFC", "Panera Bread"]}
                criteria={["Cookie banner present", "CCPA rights documented", "Do Not Sell link", "Privacy policy updated within 2 years"]}
              />
              <TierExplainer
                tier="Basic Compliance"
                color="#f59e0b"
                chains={["Bojangles", "Arby's", "Wingstop", "Jimmy John's"]}
                criteria={["Privacy policy exists", "Some CCPA mention", "No interactive consent tools", "Limited or no DSAR process"]}
              />
              <TierExplainer
                tier="Minimal / Non-Compliant"
                color="#ef4444"
                chains={["Cook Out", "Godfather's Pizza", "Hot Stuff Foods"]}
                criteria={["Outdated or missing privacy policy", "No CCPA disclosure", "No consumer rights process", "No consent mechanism"]}
              />
            </div>
          </Section>

          {/* Cookie banners */}
          <Section id="cookie-banners" icon={<Cookie size={18} />} title="Anatomy of a Cookie Banner">
            <p className="text-sm text-muted-foreground mb-4">Not all cookie banners are equal. Here's how to read what you're seeing:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <BannerType name="Opt-In (GDPR Compliant)" color="#22c55e" desc='Shows "Accept All" and "Reject All" with equal prominence. Requires explicit user action before non-essential cookies fire. Required under GDPR.' example="Wendy's, Domino's (EU-facing)" />
              <BannerType name="Opt-Out (CCPA Model)" color="#3b82f6" desc='Site loads all cookies; user can opt out via "Do Not Sell" or cookie settings link. Consent is assumed unless user objects. Standard for US sites.' example="Most US QSR chains" />
              <BannerType name="Informational Only" color="#f59e0b" desc='Banner just says "We use cookies" with no real choice. Only acceptable for strictly necessary cookies. Often a compliance gap.' example="Many smaller QSR chains" />
              <BannerType name="No Banner" color="#ef4444" desc='No consent mechanism visible. Cookies may fire without any notice. This is a significant risk in states with active enforcement.' example="12 chains in our study" />
            </div>
            <div className="edu-callout warning mt-4 text-sm">
              <strong>California SB 362 (Delete Act):</strong> Starting 2026, California users can submit one request to a data broker registry that cascades to all covered businesses. QSR chains using third-party loyalty platforms and ad tech should assess whether they qualify as data brokers.
            </div>
          </Section>

          {/* Consumer Rights */}
          <Section id="consumer-rights" icon={<Users size={18} />} title="Consumer Rights Request Processes (DSAR)">
            <p className="text-sm text-muted-foreground mb-4">A Data Subject Access Request (DSAR) portal lets consumers exercise their rights under CCPA, CPRA, and other laws. We evaluated whether each chain provides a discoverable, functional rights portal.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <DSARType name="OneTrust Portal" icon="✅" desc="A dedicated hosted form at privacyportal.onetrust.com. Best practice — handles identity verification, routing, and response tracking." />
              <DSARType name="Web Form / Email" icon="⚠️" desc="A custom form or privacy@company.com email address. Workable but requires manual processes. Risk of missed requests." />
              <DSARType name="Postal Mail Only" icon="❌" desc="Some chains only list a physical mailing address. This is technically compliant but creates friction that may deter users from exercising rights." />
            </div>
            <div className="edu-callout text-sm">
              <strong>Key finding:</strong> Of the 98 chains studied, only ~27 have a clearly discoverable consumer rights form or portal. 71 chains either omit this entirely, rely on email, or provide only postal mail options. For a QSR serving millions of CA residents, this is significant compliance exposure.
            </div>
          </Section>

          {/* Geo differences */}
          <Section id="geo-differences" icon={<Flag size={18} />} title="How Geography Changes What You See">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <GeoPerspective
                geo="🏖️ California"
                law="CCPA / CPRA"
                whatToLook={["'Do Not Sell or Share My Personal Information' in footer", "'Your Privacy Choices' blue icon", "Notice at Collection", "CPPA-compliant rights request process", "GPC signal honored"]}
                finding="49% of QSR chains show a Do Not Sell link. Only ~27% have a functional DSAR portal. Gap is significant for chains with high CA revenue."
              />
              <GeoPerspective
                geo="🇪🇺 EU"
                law="GDPR (Art. 7)"
                whatToLook={["Equal prominence for Accept / Reject", "Granular cookie categories (Necessary, Analytics, Marketing, etc.)", "Withdraw consent at any time", "Data Protection Officer contact", "EU-specific privacy policy"]}
                finding="Most US QSR chains don't serve EU users on their US domain. McDonald's is the most GDPR-mature with country-specific addenda for 14 EU countries."
              />
              <GeoPerspective
                geo="🍑 Georgia"
                law="None (federal baseline)"
                whatToLook={["Whether CCPA controls appear (universal vs geo-filtered)", "Cookie banner presence (voluntary)", "Privacy policy currency", "Any state-specific disclosures"]}
                finding="8 chains show CCPA opt-outs universally to all US visitors. The rest geo-filter to CA only. This 'universal' approach is considered best practice."
              />
            </div>
          </Section>

          {/* Red Flags */}
          <Section id="red-flags" icon={<AlertCircle size={18} />} title="Red Flags to Watch For">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <RedFlag flag='Missing "Do Not Sell" link' detail="Required for CA businesses. If a chain collects and shares data with ad partners (Meta Pixel, Google Ads) but has no opt-out, this is an enforcement risk." />
              <RedFlag flag="Privacy policy last updated 2019 or earlier" detail="CCPA was enacted 2020; CPRA in 2023. A policy not updated since then almost certainly misses required disclosures." />
              <RedFlag flag="No DSAR process discoverable" detail="CCPA requires businesses to provide two or more methods for submitting requests. A buried email address may not satisfy this requirement." />
              <RedFlag flag="Cookie banner with no 'Reject All'" detail="Under California regulations, if you offer an 'Accept' option, you must offer an equally prominent 'Reject' option." />
              <RedFlag flag="Loyalty program with no consent mechanism" detail="QSR loyalty apps collect substantial behavioral data. Many have separate privacy policies that are less robust than the main site." />
              <RedFlag flag="Third-party pixels firing before consent" detail="Meta Pixel, TikTok Pixel, and Google Ads tags firing before consent is obtained create CCPA 'sale' violations for chains using these platforms." />
            </div>
          </Section>
        </div>
      </div>
    </Layout>
  );
}

function Section({ id, icon, title, children }: any) {
  return (
    <section id={id} className="scroll-mt-16">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="p-1.5 rounded-lg bg-primary/10 text-primary">{icon}</div>
        <h2 className="text-base font-semibold">{title}</h2>
      </div>
      <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

function VendorCard({ name, color, desc }: { name: string; color: string; desc: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-3 h-3 rounded-full" style={{ background: color }} />
        <span className="font-semibold text-foreground text-xs font-mono">{name}</span>
      </div>
      <p className="text-xs">{desc}</p>
    </div>
  );
}

function LawCard({ name, flag, jurisdiction, rights, website_requirements, key_note }: any) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{flag}</span>
        <div>
          <h3 className="font-bold text-foreground text-sm">{name}</h3>
          <p className="text-xs text-muted-foreground">{jurisdiction}</p>
        </div>
      </div>
      <div className="mb-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Consumer Rights</p>
        <ul className="space-y-1">
          {rights.map((r: string) => (
            <li key={r} className="flex items-start gap-1.5 text-xs">
              <CheckCircle size={10} className="text-green-500 mt-0.5 flex-shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Website Requirements</p>
        <ul className="space-y-1">
          {website_requirements.map((r: string) => (
            <li key={r} className="flex items-start gap-1.5 text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </div>
      <div className="edu-callout text-xs">{key_note}</div>
    </div>
  );
}

function ComparisonTable() {
  const rows = [
    { aspect: "Consent model", ccpa: "Opt-OUT (data processing allowed unless objected)", gdpr: "Opt-IN (explicit consent required first)" },
    { aspect: "Cookie banner required?", ccpa: "No specific requirement, but DNS link needed", gdpr: "Yes — before non-essential cookies fire" },
    { aspect: "Do Not Sell right", ccpa: "Yes — required link for businesses that sell data", gdpr: "Right to object (Art. 21)" },
    { aspect: "Sensitive data", ccpa: "Limit sensitive PI use (CPRA)", gdpr: "Explicit consent required (Art. 9)" },
    { aspect: "Minor protection", ccpa: "16+ opt-in for selling data", gdpr: "16+ for consent (or parental consent)" },
    { aspect: "Enforcement", ccpa: "California AG / CPPA — up to $7,500/violation", gdpr: "DPAs — up to 4% global revenue or €20M" },
  ];
  return (
    <div className="rounded-xl border border-border overflow-hidden mt-4">
      <table className="data-table">
        <thead>
          <tr>
            <th>Aspect</th>
            <th>🇺🇸 CCPA/CPRA</th>
            <th>🇪🇺 GDPR</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="font-medium text-foreground text-xs">{r.aspect}</td>
              <td className="text-xs">{r.ccpa}</td>
              <td className="text-xs">{r.gdpr}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TierExplainer({ tier, color, chains, criteria }: any) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex gap-4">
      <div className="w-3 flex-shrink-0 rounded-full" style={{ background: color }} />
      <div className="flex-1">
        <h3 className="font-semibold text-foreground text-sm mb-1">{tier}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase text-muted-foreground mb-1.5">Criteria</p>
            <ul className="space-y-1">
              {criteria.map((c: string) => (
                <li key={c} className="text-xs flex items-start gap-1.5">
                  <CheckCircle size={10} className="mt-0.5 flex-shrink-0" style={{ color }} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase text-muted-foreground mb-1.5">Example Chains</p>
            <ul className="space-y-1">
              {chains.map((c: string) => (
                <li key={c} className="text-xs text-muted-foreground">{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function BannerType({ name, color, desc, example }: any) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
        <span className="font-semibold text-foreground text-xs">{name}</span>
      </div>
      <p className="text-xs text-muted-foreground mb-2">{desc}</p>
      <p className="text-[10px] text-muted-foreground italic">Example: {example}</p>
    </div>
  );
}

function DSARType({ name, icon, desc }: any) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-semibold text-foreground text-sm mb-1">{name}</h3>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </div>
  );
}

function GeoPerspective({ geo, law, whatToLook, finding }: any) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <h3 className="font-semibold text-foreground text-sm mb-0.5">{geo}</h3>
      <p className="text-[10px] font-mono text-muted-foreground mb-3">{law}</p>
      <p className="text-[10px] font-semibold uppercase text-muted-foreground mb-1.5">What to look for</p>
      <ul className="space-y-1 mb-3">
        {whatToLook.map((i: string) => (
          <li key={i} className="text-xs flex items-start gap-1.5">
            <Eye size={9} className="text-primary mt-0.5 flex-shrink-0" />
            {i}
          </li>
        ))}
      </ul>
      <div className="edu-callout text-xs">{finding}</div>
    </div>
  );
}

function RedFlag({ flag, detail }: any) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 border-l-4 border-l-red-400">
      <div className="flex items-start gap-2">
        <AlertCircle size={14} className="text-red-400 mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-semibold text-foreground text-xs mb-1">{flag}</p>
          <p className="text-xs text-muted-foreground">{detail}</p>
        </div>
      </div>
    </div>
  );
}
