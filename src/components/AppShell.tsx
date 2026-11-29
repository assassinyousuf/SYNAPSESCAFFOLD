"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  FileUp,
  Layers,
  Menu,
  RotateCcw,
  Settings,
  Timer,
  X,
} from "lucide-react";
import { useScaffold } from "@/lib/scaffold-store";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Study Hub", icon: Compass },
  { href: "/upload", label: "Materials", icon: FileUp },
  { href: "/roadmap", label: "Roadmap", icon: Layers },
  { href: "/sprint", label: "Focus Sprint", icon: Timer },
  { href: "/settings", label: "Preferences", icon: Settings },
];

export function AppShell({
  children,
  quietMode = false,
}: {
  children: React.ReactNode;
  quietMode?: boolean;
}) {
  const pathname = usePathname();
  const { resetDemoState } = useScaffold();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (quietMode) {
    return (
      <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
        <main className="mx-auto w-full max-w-[1040px] px-5 py-8 sm:px-8">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      <header className="sticky top-0 z-30 border-b border-[var(--color-rule)] bg-[var(--color-paper)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              aria-label="SynapseScaffold home"
              className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[var(--color-ink)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>SynapseScaffold</span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`ui-interactive inline-flex h-9 items-center gap-2 rounded-lg px-3 text-[14px] font-medium ${
                      active
                        ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                        : "text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-md border border-[var(--color-rule)] bg-[var(--color-surface)] px-2.5 py-1 text-[12px] text-[var(--color-ink-muted)] lg:inline-block">
              Round 1 UI Prototype
            </span>
            <button
              type="button"
              onClick={resetDemoState}
              title="Reset prototype progress to initial state"
              className="ui-interactive inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 text-[13px] font-medium text-[var(--color-ink-muted)] hover:border-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset demo</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="ui-interactive inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] text-[var(--color-ink)] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[var(--color-rule)] bg-[var(--color-surface)] px-5 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`ui-interactive inline-flex h-10 items-center gap-2.5 rounded-lg px-3 text-[14px] font-medium ${
                      active
                        ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                        : "text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-muted)]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-[1280px] px-5 py-8 sm:px-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}
