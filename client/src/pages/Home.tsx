import { useState, useMemo } from "react";
import { useApp, TIER_CONFIG, CATEGORIES, ChainData } from "../lib/types";
import Layout from "../components/Layout";
import ChainCard from "../components/ChainCard";
import { Search, Filter, Grid3X3, List, SlidersHorizontal, X, ChevronDown } from "lucide-react";

type ViewMode = "grid" | "table";
type SortBy = "rank" | "name" | "tier" | "category";

export default function HomePage() {
  const { chains, loading } = useApp();
  const [search, setSearch] = useState("");
  const [selectedTier, setSelectedTier] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCMP, setSelectedCMP] = useState("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortBy>("rank");
  const [showFilters, setShowFilters] = useState(false);

  const uniqueCMPs = useMemo(() => {
    const s = new Set(chains.map(c => c.cmp_vendor).filter(Boolean));
    return ["all", ...Array.from(s).sort()];
  }, [chains]);

  const filtered = useMemo(() => {
    let result = chains.filter(c => {
      const q = search.toLowerCase();
      const matchesSearch = !q || c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
      const matchesTier = selectedTier === "all" || c.privacy_tier === selectedTier;
      const matchesCat = selectedCategory === "All" || c.category === selectedCategory ||
        (selectedCategory === "Other" && !CATEGORIES.slice(1, -1).includes(c.category));
      const matchesCMP = selectedCMP === "all" || c.cmp_vendor === selectedCMP;
      return matchesSearch && matchesTier && matchesCat && matchesCMP;
    });

    result.sort((a, b) => {
      if (sortBy === "rank") return a.rank - b.rank;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "tier") return a.privacy_tier.localeCompare(b.privacy_tier);
      if (sortBy === "category") return a.category.localeCompare(b.category);
      return 0;
    });

    return result;
  }, [chains, search, selectedTier, selectedCategory, selectedCMP, sortBy]);

  const tierCounts = useMemo(() =>
    Object.fromEntries(Object.keys(TIER_CONFIG).map(t => [t, chains.filter(c => c.privacy_tier === t).length])),
    [chains]
  );

  if (loading) return <LoadingSkeleton />;

  return (
    <Layout>
      {/* Hero */}
      <div className="border-b border-border bg-gradient-to-br from-background via-primary/5 to-background px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary uppercase tracking-wider">
                  Live Research · March 2026
                </span>
              </div>
              <h1 className="text-xl font-bold text-foreground mb-1">QSR Privacy Observatory</h1>
              <p className="text-sm text-muted-foreground max-w-xl">
                Client-facing privacy program analysis of the top 98 US fast food and quick-service chains.
                Cookie banners, consent management, CCPA/GDPR compliance, and consumer rights — viewed from
                California, EU, and Georgia perspectives.
              </p>
            </div>
            {/* Quick stats */}
            <div className="flex gap-4 flex-shrink-0">
              <StatPill num={chains.length} label="Chains" />
              <StatPill num={Math.round(chains.length * 3)} label="Screenshots" />
              <StatPill num={chains.filter(c => c.privacy_tier === "tier1_best_in_class").length} label="Best in Class" color="text-green-600" />
              <StatPill num={chains.filter(c => c.do_not_sell_link === "Yes").length} label="Do Not Sell" color="text-blue-600" />
            </div>
          </div>

          {/* Tier overview bar */}
          <div className="mt-5 flex gap-2 flex-wrap">
            {Object.entries(TIER_CONFIG).map(([key, cfg]) => (
              <button
                key={key}
                onClick={() => setSelectedTier(selectedTier === key ? "all" : key)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                  selectedTier === key
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/30 text-muted-foreground hover:text-foreground"
                }`}
                data-testid={`button-tier-${key}`}
              >
                <span className={`status-dot ${cfg.dot}`} />
                {cfg.label}
                <span className="font-mono font-bold">{tierCounts[key] || 0}</span>
              </button>
            ))}
            {selectedTier !== "all" && (
              <button onClick={() => setSelectedTier("all")} className="flex items-center gap-1 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground">
                <X size={12} /> Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="border-b border-border bg-background/60 backdrop-blur-sm px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[180px] max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search chains..."
              className="w-full h-8 pl-8 pr-3 text-sm bg-accent/50 border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary focus:bg-background placeholder:text-muted-foreground"
              data-testid="input-search"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X size={12} />
              </button>
            )}
          </div>

          {/* Category filter */}
          <div className="flex gap-1 overflow-x-auto pb-0.5" style={{maxWidth: '400px'}}>
            {CATEGORIES.slice(0, 8).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`filter-pill flex-shrink-0 ${selectedCategory === cat ? "active" : ""}`}
                data-testid={`button-cat-${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="ml-auto flex gap-2 items-center">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as SortBy)}
              className="h-8 text-xs px-2 pr-6 bg-accent/50 border border-border rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
              data-testid="select-sort"
            >
              <option value="rank">Sort: Rank</option>
              <option value="name">Sort: Name</option>
              <option value="tier">Sort: Tier</option>
              <option value="category">Sort: Category</option>
            </select>

            {/* View toggle */}
            <div className="flex border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 transition-colors ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "hover:bg-accent text-muted-foreground"}`}
                data-testid="button-view-grid"
              >
                <Grid3X3 size={14} />
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`p-1.5 transition-colors ${viewMode === "table" ? "bg-primary text-primary-foreground" : "hover:bg-accent text-muted-foreground"}`}
                data-testid="button-view-table"
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs text-muted-foreground">
            Showing <strong className="text-foreground">{filtered.length}</strong> of {chains.length} chains
            {search && <> matching "<span className="text-primary">{search}</span>"</>}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Filter size={32} className="mx-auto mb-3 opacity-30" />
            <p>No chains match your filters.</p>
            <button onClick={() => { setSearch(""); setSelectedTier("all"); setSelectedCategory("All"); }} className="text-primary text-sm mt-2 hover:underline">
              Clear all filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="chains-grid">
            {filtered.map(chain => (
              <ChainCard key={chain.slug} chain={chain} />
            ))}
          </div>
        ) : (
          <TableView chains={filtered} />
        )}
      </div>
    </Layout>
  );
}

function TableView({ chains }: { chains: ChainData[] }) {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead className="bg-muted/50">
            <tr>
              <th className="pl-4">#</th>
              <th>Chain</th>
              <th>Category</th>
              <th>Privacy Tier</th>
              <th>CMP Vendor</th>
              <th className="text-center">Banner</th>
              <th className="text-center">CCPA</th>
              <th className="text-center">DNS</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {chains.map(chain => (
              <ChainCard key={chain.slug} chain={chain} view="table-row" />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatPill({ num, label, color }: { num: number; label: string; color?: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className={`text-lg font-bold ${color || "text-foreground"}`}>{num}</span>
      <span className="text-xs text-muted-foreground whitespace-nowrap">{label}</span>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="chains-grid">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="bg-card border border-border rounded-xl overflow-hidden animate-pulse">
              <div className="h-36 bg-accent/50" />
              <div className="p-3.5 space-y-2">
                <div className="h-4 bg-accent/50 rounded w-3/4" />
                <div className="h-3 bg-accent/30 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
