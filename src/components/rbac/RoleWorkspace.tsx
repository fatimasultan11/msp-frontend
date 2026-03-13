"use client";

import Link from "next/link";
import { ReactNode, type ComponentType, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Bell,
  Briefcase,
  Buildings,
  CalendarDots,
  ChartBar,
  ChatsCircle,
  CheckCircle,
  Coins,
  Funnel,
  Gauge,
  Gavel,
  Globe,
  House,
  Key,
  Lifebuoy,
  ListBullets,
  LockKey,
  MagnifyingGlass,
  Palette,
  Receipt,
  ShieldCheck,
  ShootingStar,
  SquaresFour,
  TrendUp,
  UserCircle,
  UsersThree,
  Waveform,
  FileText,
  Code,
  PlusCircle,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { useMockRoleStore } from "@/lib/stores/mockRoleStore";
import { useAuthStore } from "@/lib/stores/authStore";
import { env } from "@/lib/config/env";
import { ROLE_LABELS, ROLE_NAV } from "@/components/rbac/roleConfig";
import { EmptyState, ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Input } from "@/components/ui/input";
import type { AppRole, RoleNavIcon } from "@/types/rbac";

interface RoleWorkspaceProps {
  role: AppRole;
  title: string;
  description: string;
  children: ReactNode;
}

type PreviewState = "live" | "loading" | "empty" | "error" | "disabled";

const NAV_ICONS: Record<RoleNavIcon, ComponentType<{ className?: string }>> = {
  gauge: Gauge,
  bookings: Receipt,
  calendar: CalendarDots,
  wallet: Coins,
  user: UserCircle,
  shield: ShieldCheck,
  star: ShootingStar,
  gavel: Gavel,
  file: FileText,
  building: Buildings,
  list: ListBullets,
  plus: PlusCircle,
  chat: ChatsCircle,
  coins: Coins,
  users: UsersThree,
  code: Code,
  key: Key,
  webhook: Waveform,
  palette: Palette,
  check: CheckCircle,
  funnel: Funnel,
  briefcase: Briefcase,
  chart: ChartBar,
  boxes: SquaresFour,
  scroll: FileText,
  trend: TrendUp,
  broadcast: Waveform,
  globe: Globe,
  bell: Bell,
  lock: LockKey,
};

export function RoleWorkspace({
  role,
  title,
  description,
  children,
}: RoleWorkspaceProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const authUser = useAuthStore((s) => s.user);
  const currentRole = (authUser?.role ?? useMockRoleStore((s) => s.role)) as AppRole;
  const setRole = useMockRoleStore((s) => s.setRole);
  const nav = ROLE_NAV[role];
  const [previewState, setPreviewState] = useState<PreviewState>(
    parsePreviewState(searchParams.get("uiState"))
  );
  const stateButtons: PreviewState[] = ["live", "loading", "empty", "error", "disabled"];
  const activeNavItem = useMemo(
    () => nav.find((item) => pathname === item.href) ?? nav[0],
    [nav, pathname]
  );

  useEffect(() => {
    setPreviewState(parsePreviewState(searchParams.get("uiState")));
  }, [searchParams]);

  function applyPreviewState(nextState: PreviewState) {
    setPreviewState(nextState);
    const nextParams = new URLSearchParams(searchParams.toString());
    if (nextState === "live") {
      nextParams.delete("uiState");
    } else {
      nextParams.set("uiState", nextState);
    }
    const query = nextParams.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[290px_minmax(0,1fr)]">
      <aside className="xl:sticky xl:top-24 xl:self-start">
        <div className="overflow-hidden rounded-3xl border border-[#163f24] bg-[#163f24] text-white shadow-sm xl:flex xl:min-h-[calc(100vh-8rem)] xl:flex-col">
          <div className="border-b border-white/10 px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              {ROLE_LABELS[role]} workspace
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-white/70">{description}</p>
          </div>
          <div className="px-3 py-3 xl:flex-1 xl:overflow-y-auto">
            <nav className="space-y-1" aria-label={`${ROLE_LABELS[role]} navigation`}>
              {nav.map((item) => {
                const active = pathname === item.href;
                const Icon = NAV_ICONS[item.icon];
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors",
                      active
                        ? "bg-white text-[#163f24] shadow-sm"
                        : "text-white/78 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="border-t border-white/10 px-4 py-4">
            <div className="rounded-2xl bg-white/8 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Workspace mode</p>
              <p className="mt-2 text-sm text-white/80">Internal app navigation is now full-screen and shared across all roles.</p>
            </div>
          </div>
        </div>
      </aside>

      <section className="min-w-0 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 rounded-2xl border border-gray-200 bg-[#f8fafb] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-[#1e5631] text-white shadow-sm">
                <House className="size-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                  {ROLE_LABELS[role]} control surface
                </p>
                <p className="mt-1 text-sm font-medium text-gray-900">
                  {activeNavItem.label} / {title}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="relative min-w-[220px] flex-1 sm:min-w-[280px]">
                <MagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                <Input
                  aria-label="Search workspace"
                  placeholder="Search modules, records, workflows..."
                  className="h-11 rounded-2xl border-gray-200 bg-white pl-10 pr-4 shadow-none"
                />
              </label>
              <button
                type="button"
                className="flex size-11 items-center justify-center rounded-2xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50"
                aria-label="Notifications"
              >
                <Bell className="size-5" />
              </button>
              <button
                type="button"
                className="flex size-11 items-center justify-center rounded-2xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50"
                aria-label="Support"
              >
                <Lifebuoy className="size-5" />
              </button>
              <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-3 py-2.5">
                <div className="flex size-9 items-center justify-center rounded-full bg-[#1e5631] text-sm font-semibold text-white">
                  {ROLE_LABELS[currentRole].charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{ROLE_LABELS[currentRole]}</p>
                  <p className="text-xs text-gray-500">Workspace preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">Live workspace</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-gray-600">{description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1e5631]/10 px-3 py-1.5 text-xs font-medium text-[#1e5631]">
              Active Role: {ROLE_LABELS[currentRole]}
            </span>
            {env.useMockData ? (
              <select
                value={currentRole}
                onChange={(e) => setRole(e.target.value as AppRole)}
                className="h-10 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-700"
                aria-label="Switch role preview"
              >
                {Object.keys(ROLE_LABELS).map((r) => (
                  <option key={r} value={r}>
                    {ROLE_LABELS[r as AppRole]}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-[#f8fafb] p-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-1 text-[11px] font-medium uppercase tracking-wide text-gray-500">
              Preview State
            </span>
            {stateButtons.map((state) => (
              <button
                key={state}
                type="button"
                onClick={() => applyPreviewState(state)}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-xs font-medium capitalize transition-colors",
                  previewState === state
                    ? "bg-[#1e5631] text-white shadow-sm"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                )}
                aria-pressed={previewState === state}
              >
                {state}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 min-h-[55vh]">
          {previewState === "loading" ? (
            <LoadingState rows={4} />
          ) : previewState === "empty" ? (
            <EmptyState
              title={`No ${title.toLowerCase()} data`}
              message="No records match the current criteria in this mock scenario."
            />
          ) : previewState === "error" ? (
            <ErrorState
              message="Unable to load this section. Please retry."
              onRetry={() => applyPreviewState("live")}
            />
          ) : previewState === "disabled" ? (
            <div className="space-y-3">
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                This section is currently disabled in preview mode.
              </div>
              <div className="pointer-events-none opacity-50">{children}</div>
            </div>
          ) : (
            children
          )}
        </div>
      </section>
    </div>
  );
}

function parsePreviewState(value: string | null): PreviewState {
  if (
    value === "live" ||
    value === "loading" ||
    value === "empty" ||
    value === "error" ||
    value === "disabled"
  ) {
    return value;
  }
  return "live";
}
