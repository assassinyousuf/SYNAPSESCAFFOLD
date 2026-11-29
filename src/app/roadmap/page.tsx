"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  Play,
  Target,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useScaffold } from "@/lib/scaffold-store";

export default function RoadmapPage() {
  const router = useRouter();
  const { state, setActiveSprint, startSprint } = useScaffold();

  const defaultSelected =
    state.nodes.find(
      (n) =>
        n.status === "needs_review" ||
        n.status === "in_progress" ||
        n.status === "ready"
    )?.id ?? "n3";
  const [selectedNodeId, setSelectedNodeId] = useState(defaultSelected);

  const selectedNode =
    state.nodes.find((n) => n.id === selectedNodeId) ?? state.nodes[2];

  const matchingSprints = state.sprints.filter(
    (s) => s.nodeId === selectedNode.id
  );
  const preferredSprint =
    matchingSprints.find((s) => s.sprintKind === "corrective") ??
    matchingSprints[0] ??
    state.sprints[0];

  const handleStartSprint = (sprintId: string) => {
    setActiveSprint(sprintId);
    startSprint(sprintId);
    router.push("/sprint");
  };

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="border-b border-[var(--color-rule)] pb-6">
          <h1 className="text-[28px] font-bold tracking-tight text-[var(--color-ink)]">
            Learning Roadmap
          </h1>
          <p className="mt-1 max-w-[65ch] text-[15px] text-[var(--color-ink-muted)]">
            Topics are sequenced by prerequisite dependencies. Completing active
            retrieval unlocks downstream nodes; missed prerequisites insert
            smaller corrective sprints.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Prerequisite Track */}
          <section className="space-y-3 lg:col-span-6" aria-label="Topic sequence">
            {state.nodes.map((node) => {
              const isSelected = node.id === selectedNode.id;
              const isLocked = node.status === "locked";
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`ui-interactive flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left ${
                    isSelected
                      ? "border-[var(--color-accent)] bg-[var(--color-surface)]"
                      : "border-[var(--color-rule)] bg-[var(--color-surface)] hover:border-[var(--color-ink-muted)]"
                  } ${isLocked ? "opacity-75" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[12px] font-semibold ${
                        node.status === "mastered"
                          ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
                          : node.status === "needs_review"
                          ? "bg-[var(--color-adapt-soft)] text-[var(--color-adapt)]"
                          : node.status === "locked"
                          ? "bg-[var(--color-surface-muted)] text-[var(--color-ink-muted)]"
                          : "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                      }`}
                    >
                      {node.status === "mastered" ? (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      ) : node.status === "needs_review" ? (
                        <AlertCircle className="h-4 w-4" aria-hidden="true" />
                      ) : node.status === "locked" ? (
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <span className="font-mono-data">{node.position}</span>
                      )}
                    </div>

                    <div>
                      <p className="text-[15px] font-semibold text-[var(--color-ink)]">
                        {node.title}
                      </p>
                      <p className="mt-1 text-[13px] text-[var(--color-ink-muted)]">
                        {node.description}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[12px] text-[var(--color-ink-muted)]">
                        <span className="font-mono-data">{node.sourcePages}</span>
                        {node.prerequisites.length > 0 && (
                          <span>
                            Requires:{" "}
                            {node.prerequisites
                              .map(
                                (pid) =>
                                  state.nodes.find((n) => n.id === pid)?.position
                              )
                              .filter(Boolean)
                              .map((pos) => `Node ${pos}`)
                              .join(", ")}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-md px-2.5 py-1 text-[12px] font-medium ${
                      node.status === "mastered"
                        ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
                        : node.status === "needs_review"
                        ? "bg-[var(--color-adapt-soft)] text-[var(--color-adapt)]"
                        : node.status === "locked"
                        ? "bg-[var(--color-surface-muted)] text-[var(--color-ink-muted)]"
                        : "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                    }`}
                  >
                    {node.status === "mastered"
                      ? `Mastered`
                      : node.status === "needs_review"
                      ? "Adapted"
                      : node.status === "locked"
                      ? "Locked"
                      : node.status === "in_progress"
                      ? "Active"
                      : "Ready"}
                  </span>
                </button>
              );
            })}
          </section>

          {/* Selected Node & Micro-Sprint Inspector */}
          <aside className="lg:col-span-6">
            <div className="sticky top-24 rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-4">
                <div>
                  <p className="text-[13px] font-medium text-[var(--color-ink-muted)]">
                    Node {selectedNode.position} ({selectedNode.sourcePages})
                  </p>
                  <h2 className="mt-0.5 text-[20px] font-bold text-[var(--color-ink)]">
                    {selectedNode.title}
                  </h2>
                </div>
                <span className="font-mono-data rounded-md bg-[var(--color-surface-muted)] px-2.5 py-1 text-[12px] font-medium text-[var(--color-ink)]">
                  Difficulty {selectedNode.difficulty}/5
                </span>
              </div>

              {selectedNode.status === "locked" ? (
                <div className="mt-5 space-y-4">
                  <div className="rounded-lg bg-[var(--color-surface-muted)] p-4 text-[14px] text-[var(--color-ink-muted)]">
                    <p className="font-semibold text-[var(--color-ink)]">
                      Locked until prerequisite mastery
                    </p>
                    <p className="mt-1">
                      Complete the prerequisite node(s) above first so new
                      concepts build cleanly without working-memory overload.
                    </p>
                  </div>
                </div>
              ) : matchingSprints.length > 0 ? (
                <div className="mt-5 space-y-5">
                  {preferredSprint.sprintKind === "corrective" && (
                    <div className="rounded-lg border border-[var(--color-adapt-border)] bg-[var(--color-adapt-soft)] p-3.5 text-[13px] text-[var(--color-ink)]">
                      <p className="font-semibold text-[var(--color-adapt)]">
                        Corrective micro-sprint inserted by Adaptive Engine
                      </p>
                      <p className="mt-1">
                        Scoped to the exact gap detected in your last retrieval
                        check.
                      </p>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[16px] font-semibold text-[var(--color-ink)]">
                        {preferredSprint.title}
                      </h3>
                      <span className="font-mono-data inline-flex items-center gap-1 text-[13px] text-[var(--color-ink-muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{preferredSprint.estimatedMin} min</span>
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
                      {preferredSprint.objective}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[var(--color-surface-muted)] p-4">
                    <p className="text-[12px] font-semibold text-[var(--color-ink)]">
                      Why this matters
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-ink-muted)]">
                      {preferredSprint.whyItMatters}
                    </p>
                  </div>

                  <div>
                    <p className="text-[13px] font-semibold text-[var(--color-ink)]">
                      Actionable steps ({preferredSprint.steps.length})
                    </p>
                    <ol className="mt-2 space-y-2">
                      {preferredSprint.steps.map((st, idx) => (
                        <li
                          key={st.id}
                          className="rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-3.5 py-2.5 text-[13px] text-[var(--color-ink)]"
                        >
                          <span className="font-mono-data mr-2 font-semibold text-[var(--color-accent)]">
                            {idx + 1}.
                          </span>
                          {st.action}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="flex items-start gap-2 text-[13px] text-[var(--color-ink-muted)]">
                    <Target
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[var(--color-ink)]">
                        Completion check:
                      </strong>{" "}
                      {preferredSprint.completionCondition}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStartSprint(preferredSprint.id)}
                    className="ui-interactive inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 text-[15px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Start this micro-sprint</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  <p className="text-[14px] text-[var(--color-ink-muted)]">
                    Node mastered during baseline setup (
                    {Math.round(selectedNode.masteryScore * 100)}% verified
                    recall).
                  </p>
                  <button
                    type="button"
                    onClick={() => handleStartSprint(state.activeSprintId)}
                    className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 text-[14px] font-medium text-[var(--color-ink)]"
                  >
                    <span>Jump to active sprint</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
