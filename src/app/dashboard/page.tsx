"use client";

import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileUp,
  Layers,
  Play,
  SlidersHorizontal,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useScaffold } from "@/lib/scaffold-store";

export default function DashboardPage() {
  const { state, hydrated } = useScaffold();

  const activeMaterial =
    state.materials.find((m) => m.id === state.activeMaterialId) ??
    state.materials[0];
  const nextSprint =
    state.sprints.find((sp) => sp.id === state.activeSprintId) ??
    state.sprints[0];
  const activeNode = state.nodes.find((n) => n.id === nextSprint?.nodeId);

  const masteredCount = state.nodes.filter(
    (n) => n.status === "mastered"
  ).length;
  const totalNodes = state.nodes.length;
  const masteryPct = Math.round((masteredCount / Math.max(1, totalNodes)) * 100);

  if (!hydrated) {
    return (
      <AppShell>
        <div className="space-y-4">
          <div className="h-8 w-56 rounded-lg bg-[var(--color-surface-muted)]" />
          <div className="h-48 w-full rounded-xl bg-[var(--color-surface-muted)]" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header Bar */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-rule)] pb-6">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-[var(--color-ink)]">
              Study Hub
            </h1>
            <p className="mt-1 text-[15px] text-[var(--color-ink-muted)]">
              Active material:{" "}
              <span className="font-medium text-[var(--color-ink)]">
                {activeMaterial.title}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/upload"
              className="ui-interactive inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] px-3.5 text-[13px] font-medium text-[var(--color-ink)] hover:border-[var(--color-ink-muted)]"
            >
              <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload material</span>
            </Link>
            <Link
              href="/onboarding"
              className="ui-interactive inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] px-3.5 text-[13px] font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Run setup wizard</span>
            </Link>
          </div>
        </div>

        {/* Primary Next Action — One Clear Task First */}
        <section aria-labelledby="next-action-heading">
          <div
            className={`rounded-xl border p-6 sm:p-8 ${
              nextSprint?.sprintKind === "corrective"
                ? "border-[var(--color-adapt-border)] bg-[var(--color-adapt-soft)]"
                : "border-[var(--color-rule)] bg-[var(--color-surface)]"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-[68ch]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12px] font-semibold ${
                      nextSprint?.sprintKind === "corrective"
                        ? "bg-[var(--color-surface)] text-[var(--color-adapt)]"
                        : "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                    }`}
                  >
                    {nextSprint?.sprintKind === "corrective"
                      ? "Adapted corrective sprint"
                      : "Your single next action"}
                  </span>
                  <span className="font-mono-data inline-flex items-center gap-1 text-[13px] text-[var(--color-ink-muted)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{nextSprint?.estimatedMin ?? 15} min</span>
                  </span>
                  {activeNode && (
                    <span className="font-mono-data text-[13px] text-[var(--color-ink-muted)]">
                      {activeNode.sourcePages}
                    </span>
                  )}
                </div>

                <h2
                  id="next-action-heading"
                  className="mt-3 text-[24px] font-bold tracking-tight text-[var(--color-ink)]"
                >
                  {nextSprint?.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                  {nextSprint?.objective}
                </p>
              </div>

              <Link
                href="/sprint"
                className="ui-interactive inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 text-[15px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Enter Focus Workspace</span>
              </Link>
            </div>

            {nextSprint && (
              <div className="mt-6 border-t border-[var(--color-rule)] pt-5">
                <p className="text-[13px] font-semibold text-[var(--color-ink)]">
                  Sprint checklist preview ({nextSprint.steps.length} steps)
                </p>
                <ol className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {nextSprint.steps.map((st, idx) => (
                    <li
                      key={st.id}
                      className="rounded-lg bg-[var(--color-paper)] px-3.5 py-2.5 text-[13px] text-[var(--color-ink-muted)]"
                    >
                      <span className="font-mono-data mr-1.5 font-semibold text-[var(--color-ink)]">
                        {idx + 1}.
                      </span>
                      {st.action}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>

        {/* Two-Column Split: Roadmap Snapshot + Visible Adaptation Feed */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Roadmap Progress */}
          <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--color-ink)]">
                  Learning roadmap progress
                </h2>
                <p className="mt-0.5 text-[13px] text-[var(--color-ink-muted)]">
                  Prerequisite-ordered concepts extracted from your material
                </p>
              </div>
              <Link
                href="/roadmap"
                className="ui-interactive inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-accent)] hover:underline"
              >
                <span>Full roadmap</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-4 divide-y divide-[var(--color-rule)]">
              {state.nodes.map((node) => (
                <div
                  key={node.id}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-data text-[12px] text-[var(--color-ink-muted)]">
                        0{node.position}
                      </span>
                      <p className="truncate text-[14px] font-semibold text-[var(--color-ink)]">
                        {node.title}
                      </p>
                    </div>
                    <p className="mt-0.5 pl-6 text-[13px] text-[var(--color-ink-muted)]">
                      {node.sourcePages}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-md px-2.5 py-1 text-[12px] font-medium ${
                      node.status === "mastered"
                        ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
                        : node.status === "needs_review"
                        ? "bg-[var(--color-adapt-soft)] text-[var(--color-adapt)]"
                        : node.status === "ready" || node.status === "in_progress"
                        ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                        : "bg-[var(--color-surface-muted)] text-[var(--color-ink-muted)]"
                    }`}
                  >
                    {node.status === "mastered"
                      ? `Mastered (${Math.round(node.masteryScore * 100)}%)`
                      : node.status === "needs_review"
                      ? "Needs reinforcement"
                      : node.status === "in_progress"
                      ? "In progress"
                      : node.status === "ready"
                      ? "Ready next"
                      : "Locked"}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Right: Consistency Figures & Adaptation Feed */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
              <h2 className="text-[16px] font-semibold text-[var(--color-ink)]">
                Session consistency
              </h2>
              <dl className="mt-4 grid grid-cols-3 divide-x divide-[var(--color-rule)] border-t border-[var(--color-rule)] pt-4">
                <div className="pr-3">
                  <dt className="text-[12px] text-[var(--color-ink-muted)]">
                    Mastered
                  </dt>
                  <dd className="font-mono-data mt-1 text-[22px] font-semibold text-[var(--color-ink)]">
                    {masteredCount}/{totalNodes}
                  </dd>
                </div>
                <div className="px-3">
                  <dt className="text-[12px] text-[var(--color-ink-muted)]">
                    Coverage
                  </dt>
                  <dd className="font-mono-data mt-1 text-[22px] font-semibold text-[var(--color-ink)]">
                    {masteryPct}%
                  </dd>
                </div>
                <div className="pl-3">
                  <dt className="text-[12px] text-[var(--color-ink-muted)]">
                    Sprints run
                  </dt>
                  <dd className="font-mono-data mt-1 text-[22px] font-semibold text-[var(--color-ink)]">
                    {state.completedSprintCount}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-semibold text-[var(--color-ink)]">
                  Visible adaptation log
                </h2>
                <Link
                  href="/settings"
                  className="text-[13px] font-medium text-[var(--color-accent)] hover:underline"
                >
                  Settings
                </Link>
              </div>
              <div className="mt-4 space-y-3">
                {state.adaptationHistory.slice(0, 3).map((evt) => (
                  <div
                    key={evt.id}
                    className="rounded-lg bg-[var(--color-surface-muted)] p-3.5"
                  >
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--color-ink)]">
                      {evt.triggerType === "conceptual_gap" ? (
                        <AlertCircle
                          className="h-4 w-4 shrink-0 text-[var(--color-adapt)]"
                          aria-hidden="true"
                        />
                      ) : (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[var(--color-success)]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{evt.nodeTitle}</span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-ink-muted)]">
                      {evt.visibleReason}
                    </p>
                    <p className="mt-1.5 text-[12px] font-medium text-[var(--color-ink)]">
                      Change: {evt.afterSummary}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
