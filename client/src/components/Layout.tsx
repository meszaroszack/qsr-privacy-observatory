import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "../lib/types";
import { Moon, Sun, Shield, BarChart2, BookOpen, GitCompare, Home, Menu, X, ExternalLink } from "lucide-react";

const NAV_ITEMS = [
  { path: "/", label: "Observatory", icon: Home },
  { path: "/analytics", label: "Analytics", icon: BarChart2 },
  { path: "/compare", label: "Compare", icon: GitCompare },
  { path: "/learn", label: "Learn", icon: BookOpen },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const { theme, setTheme, chains } = useApp();
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Header */}
      <header className="sticky-header bg-background/80 border-b border-border h-14 flex items-center px-4 gap-4">
        <button
          className="md:hidden p-1.5 rounded-md hover:bg-accent"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          data-testid="button-menu"
        >
          {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <Link href="/" className="flex items-center gap-2 font-bold text-foreground no-underline flex-shrink-0">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
            <Shield size={15} className="text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold hidden sm:block">QSR Privacy Observatory</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 ml-2">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors no-underline ${
                location === item.path
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              <item.icon size={14} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-muted-foreground hidden sm:block">
            {chains.length} chains analyzed
          </span>
          <button
            data-testid="button-theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="absolute inset-0 bg-black/50" />
          <nav className="absolute left-0 top-0 h-full w-64 bg-card border-r border-border p-4 flex flex-col gap-1">
            <div className="flex items-center gap-2 mb-4 px-2">
              <Shield size={18} className="text-primary" />
              <span className="font-semibold text-sm">QSR Privacy Observatory</span>
            </div>
            {NAV_ITEMS.map(item => (
              <Link
                key={item.path}
                href={item.path}
                className={`sidebar-item no-underline ${location === item.path ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon size={15} />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          <span>QSR Privacy Observatory · {new Date().getFullYear()}</span>
          <span>·</span>
          <span>98 chains · 3 geo perspectives · ~490 screenshots</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Research conducted March 2026</span>
          <a
            href="https://www.perplexity.ai/computer"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-foreground transition-colors"
          >
            Created with Perplexity Computer
            <ExternalLink size={10} />
          </a>
        </div>
      </footer>
    </div>
  );
}
