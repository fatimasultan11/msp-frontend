"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "facilities", label: "Facilities" },
  { id: "room-info", label: "Room Info" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
  { id: "policies", label: "Policies" },
] as const;

type TabId = (typeof TABS)[number]["id"];

interface TabsNavigationProps {
  className?: string;
}

const HEADER_OFFSET = 140;
const SCROLL_THRESHOLD = 200;

export function TabsNavigation({ className }: TabsNavigationProps) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [isSticky, setIsSticky] = useState(false);
  const isScrollingRef = useRef(false);
  const navRef = useRef<HTMLElement>(null);

  // Handle sticky state
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > SCROLL_THRESHOLD);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for active tab detection
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    TABS.forEach((tab) => {
      const element = document.getElementById(tab.id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isScrollingRef.current) {
              setActiveTab(tab.id);
            }
          });
        },
        {
          rootMargin: `-${HEADER_OFFSET}px 0px -50% 0px`,
          threshold: 0,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const scrollToSection = useCallback((tabId: TabId) => {
    const element = document.getElementById(tabId);
    if (!element) return;

    isScrollingRef.current = true;
    setActiveTab(tabId);

    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - HEADER_OFFSET;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });

    // Reset scrolling flag after animation
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 1000);
  }, []);

  return (
    <nav
      ref={navRef}
      className={cn(
        "border-b border-gray-200 bg-white transition-shadow",
        isSticky && "sticky top-[68px] z-30 shadow-sm",
        className
      )}
      aria-label="Hotel page sections"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ul
          className="-mb-px flex gap-1 overflow-x-auto scrollbar-hide"
          role="tablist"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <li key={tab.id} role="presentation">
                <button
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  onClick={() => scrollToSection(tab.id)}
                  className={cn(
                    "relative whitespace-nowrap px-4 py-3.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e5631] focus-visible:ring-offset-2",
                    isActive
                      ? "text-[#c9a86c]"
                      : "text-gray-600 hover:text-gray-900"
                  )}
                  aria-selected={isActive}
                  aria-controls={tab.id}
                  tabIndex={isActive ? 0 : -1}
                >
                  {tab.label}
                  {/* Active indicator */}
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-0.5 transition-colors",
                      isActive ? "bg-[#c9a86c]" : "bg-transparent"
                    )}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
