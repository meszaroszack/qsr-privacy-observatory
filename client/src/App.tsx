import { useState, useEffect, useMemo } from "react";
import { useHashLocation } from "wouter/use-hash-location";
import { Router, Route, Switch, Link } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import HomePage from "./pages/Home";
import ChainDetailPage from "./pages/ChainDetail";
import ComparisonPage from "./pages/Comparison";
import EducationPage from "./pages/Education";
import AnalyticsPage from "./pages/Analytics";
import { ChainData, AppContext } from "./lib/types";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
  });

  const [chains, setChains] = useState<ChainData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    fetch("./data.json")
      .then(r => r.json())
      .then((data: ChainData[]) => {
        setChains(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <AppContext.Provider value={{ chains, loading, theme, setTheme }}>
      <Router hook={useHashLocation}>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/chain/:slug" component={ChainDetailPage} />
          <Route path="/compare" component={ComparisonPage} />
          <Route path="/learn" component={EducationPage} />
          <Route path="/analytics" component={AnalyticsPage} />
          <Route>
            <div className="flex items-center justify-center h-screen">
              <div className="text-center">
                <p className="text-4xl font-bold mb-4">404</p>
                <Link href="/" className="text-primary hover:underline">← Back to Observatory</Link>
              </div>
            </div>
          </Route>
        </Switch>
      </Router>
      <Toaster />
    </AppContext.Provider>
  );
}
