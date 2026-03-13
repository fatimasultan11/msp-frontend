"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SearchMode = "standard" | "conversational";
type DateMode = "gregorian" | "hijri";

const RECENT_KEY = "msp_recent_searches";

export function AdvancedSearchShell() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchMode, setSearchMode] = useState<SearchMode>("standard");
  const [dateMode, setDateMode] = useState<DateMode>("gregorian");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const currentLocation = searchParams.get("location") || "Riyadh";
  const permitOnly = searchParams.get("permitOnly") === "1";
  const instantBookOnly = searchParams.get("instantBookOnly") === "1";
  const haramViewOnly = searchParams.get("haramViewOnly") === "1";

  useEffect(() => {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      const parsed = raw ? (JSON.parse(raw) as string[]) : [];
      setRecentSearches(parsed.slice(0, 5));
    } catch {
      setRecentSearches([]);
    }
  }, []);

  useEffect(() => {
    const unique = [currentLocation, ...recentSearches.filter((item) => item !== currentLocation)].slice(0, 5);
    setRecentSearches(unique);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(unique));
    } catch {
      // Ignore storage issues in preview mode.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLocation]);

  function updateQuery(name: string, enabled: boolean) {
    const next = new URLSearchParams(searchParams.toString());
    if (enabled) next.set(name, "1");
    else next.delete(name);
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function applyRecent(location: string) {
    const next = new URLSearchParams(searchParams.toString());
    next.set("location", location);
    const query = next.toString();
    router.replace(`${pathname}?${query}`, { scroll: false });
  }

  const activeBehaviorCount = useMemo(
    () => [permitOnly, instantBookOnly, haramViewOnly].filter(Boolean).length,
    [permitOnly, instantBookOnly, haramViewOnly]
  );

  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl space-y-3 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">Advanced Search</span>
          <span className="rounded-full bg-[#1e5631]/10 px-2 py-0.5 text-[11px] font-medium text-[#1e5631]">
            Active behaviors: {activeBehaviorCount}
          </span>
        </div>

        <div className="grid gap-2 lg:grid-cols-3">
          <div className="rounded-lg border border-gray-200 p-2">
            <p className="text-xs text-gray-500">Search Interface</p>
            <div className="mt-1 flex gap-1">
              {(["standard", "conversational"] as const).map((mode) => (
                <Button
                  key={mode}
                  type="button"
                  size="sm"
                  variant={searchMode === mode ? "default" : "outline"}
                  className={cn("rounded-md", searchMode === mode && "bg-[#1e5631] text-white hover:bg-[#1e5631]/90")}
                  onClick={() => setSearchMode(mode)}
                >
                  {mode}
                </Button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 p-2">
            <p className="text-xs text-gray-500">Date System</p>
            <div className="mt-1 flex gap-1">
              {(["gregorian", "hijri"] as const).map((mode) => (
                <Button
                  key={mode}
                  type="button"
                  size="sm"
                  variant={dateMode === mode ? "default" : "outline"}
                  className={cn("rounded-md", dateMode === mode && "bg-[#1e5631] text-white hover:bg-[#1e5631]/90")}
                  onClick={() => setDateMode(mode)}
                >
                  {mode}
                </Button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 p-2">
            <p className="text-xs text-gray-500">Behavior Filters</p>
            <div className="mt-1 flex flex-wrap gap-1">
              <Button
                type="button"
                size="sm"
                variant={permitOnly ? "default" : "outline"}
                className={cn("rounded-md", permitOnly && "bg-[#1e5631] text-white hover:bg-[#1e5631]/90")}
                onClick={() => updateQuery("permitOnly", !permitOnly)}
              >
                Permit Available
              </Button>
              <Button
                type="button"
                size="sm"
                variant={instantBookOnly ? "default" : "outline"}
                className={cn("rounded-md", instantBookOnly && "bg-[#1e5631] text-white hover:bg-[#1e5631]/90")}
                onClick={() => updateQuery("instantBookOnly", !instantBookOnly)}
              >
                Instant Book
              </Button>
              <Button
                type="button"
                size="sm"
                variant={haramViewOnly ? "default" : "outline"}
                className={cn("rounded-md", haramViewOnly && "bg-[#1e5631] text-white hover:bg-[#1e5631]/90")}
                onClick={() => updateQuery("haramViewOnly", !haramViewOnly)}
              >
                Haram View
              </Button>
            </div>
          </div>
        </div>

        {recentSearches.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-500">Recent searches:</span>
            {recentSearches.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => applyRecent(item)}
                className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs text-gray-700 hover:bg-gray-100"
              >
                {item}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
