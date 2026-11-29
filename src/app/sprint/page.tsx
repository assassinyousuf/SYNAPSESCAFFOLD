"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Eye,
  EyeOff,
  Square,
  Target,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { FocusAudioPanel } from "@/components/FocusAudioPanel";
import { VisualTimer } from "@/components/VisualTimer";
import { useScaffold } from "@/lib/scaffold-store";

export default function FocusWorkspacePage() {
  const router = useRouter();
  const { state, hydrated, toggleSprintStep, completeSprint } = useScaffold();
  const [quietMode, setQuietMode] = useState(false);
  const [showSources, setShowSources] = useState(true);
  const [quietPresence, setQuietPresence] = useState(false);

  const activeSprint =
    state.sprints.find((s) => s.id === state.activeSprintId) ?? state.sprints[0];

  const completedSteps = activeSprint.steps.filter((s) => s.done).length;
  const totalSteps = activeSprint.steps.length;

  const handleFinishSprint = () => {
    completeSprint(activeSprint.id);
    router.push("/retrieval");
  };

  if (!hydrated) {
    return (
      <AppShell>
        <div className="h-64 rounded-xl bg-[var(--color-surface-muted)]" />
      </AppShell>
    );
  }

  return (
    <AppShell quietMode={quietMode}>
      <div className="space-y-6">
        {/* Top Focus Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-rule)] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-md px-2.5 py-1 text-[12px] font-semibold ${
                  activeSprint.sprintKind === "corrective"
                    ? "bg-[var(--color-adapt-soft)] text-[var(--color-adapt)]"
                    : "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                }`}
              >
                {activeSprint.sprintKind === "corrective"
                  ? "Corrective Micro-Sprint"
                  : "Focus Workspace"}
              </span>
              <span className="font-mono-data text-[13px] text-[var(--color-ink-muted)]">
                {completedSteps}/{totalSteps} steps checked
              </span>
            </div>
            <h1 className="mt-2 text-[24px] font-bold tracking-tight text-[var(--color-ink)] sm:text-[28px]">
              {activeSprint.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setQuietMode((q) => !q)}
              className="ui-interactive inline-flex h-9 whitespace-nowrap items-center gap-2 rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] px-3.5 text-[13px] font-medium text-[var(--color-ink)] hover:border-[var(--color-ink-muted)]"
            >
              {quietMode ? (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show navigation</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Quiet focus mode</span>
                </>
              )}
            </button>
            <Link
              href="/roadmap"
              className="ui-interactive inline-flex h-9 items-center rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] px-3.5 text-[13px] font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            >
              Back to roadmap
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary Focus Column */}
          <div className="space-y-6 lg:col-span-7">
            {/* Single Active Objective */}
            <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
              <p className="text-[13px] font-semibold text-[var(--color-accent)]">
                Current sprint objective
              </p>
              <p className="mt-1.5 text-[17px] font-medium leading-relaxed text-[var(--color-ink)]">
                {activeSprint.objective}
              </p>
              <p className="mt-3 border-t border-[var(--color-rule)] pt-3 text-[13px] text-[var(--color-ink-muted)]">
                <strong className="text-[var(--color-ink)]">
                  Why it matters:
                </strong>{" "}
                {activeSprint.whyItMatters}
              </p>
            </section>

            {/* Interactive Micro-Step Checklist */}
            <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-[17px] font-semibold text-[var(--color-ink)]">
                  Action checklist
                </h2>
                <span className="font-mono-data text-[13px] text-[var(--color-ink-muted)]">
                  {Math.round((completedSteps / Math.max(1, totalSteps)) * 100)}%
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {activeSprint.steps.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => toggleSprintStep(activeSprint.id, st.id)}
                    className={`ui-interactive flex w-full items-start gap-3 rounded-lg border p-3.5 text-left ${
                      st.done
                        ? "border-[var(--color-success-border)] bg-[var(--color-success-soft)]"
                        : "border-[var(--color-rule)] bg-[var(--color-paper)] hover:border-[var(--color-ink-muted)]"
                    }`}
                  >
                    {st.done ? (
                      <CheckSquare
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Square
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-ink-muted)]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`text-[14px] leading-relaxed ${
                        st.done
                          ? "text-[var(--color-ink-muted)] line-through"
                          : "text-[var(--color-ink)]"
                      }`}
                    >
                      {st.action}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-lg bg-[var(--color-surface-muted)] p-3.5 text-[13px] text-[var(--color-ink-muted)]">
                <Target
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[var(--color-ink)]">
                    Completion condition:
                  </strong>{" "}
                  {activeSprint.completionCondition}
                </span>
              </div>
            </section>

            {/* Grounded Source Excerpts (Collapsible) */}
            <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen
                    className="h-4 w-4 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <h2 className="text-[16px] font-semibold text-[var(--color-ink)]">
                    Source material excerpts
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSources((s) => !s)}
                  className="text-[13px] font-medium text-[var(--color-accent)] hover:underline"
                >
                  {showSources ? "Collapse" : "Show sources"}
                </button>
              </div>

              {showSources && (
                <div className="mt-4 space-y-3">
                  {activeSprint.sourceRefs.map((ref) => (
                    <blockquote
                      key={ref.chunkId}
                      className="rounded-lg border-l-2 border-[var(--color-accent)] bg-[var(--color-paper)] p-4 text-[14px] leading-relaxed text-[var(--color-ink)]"
                    >
                      <p className="font-mono-data mb-1.5 text-[12px] font-medium text-[var(--color-ink-muted)]">
                        Uploaded source: {ref.section} ({ref.page})
                      </p>
                      <p>{ref.excerpt}</p>
                    </blockquote>
                  ))}

                  <div className="rounded-lg bg-[var(--color-surface-muted)] p-4 text-[13px] leading-relaxed text-[var(--color-ink-muted)]">
                    {activeSprint.explanatoryContext}
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right Rail: Externalized Timer + Opt-in Tools + Transition CTA */}
          <div className="space-y-6 lg:col-span-5">
            <VisualTimer durationMin={activeSprint.estimatedMin} />

            <FocusAudioPanel />

            {/* Optional Study Presence Habit (honestly framed) */}
            <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Users
                    className="h-4 w-4 text-[var(--color-ink-muted)]"
                    aria-hidden="true"
                  />
                  <h3 className="text-[15px] font-semibold text-[var(--color-ink)]">
                    Quiet study room (optional)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setQuietPresence((p) => !p)}
                  className={`ui-interactive h-8 rounded-lg border px-3 text-[12px] font-medium ${
                    quietPresence
                      ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                      : "border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-muted)]"
                  }`}
                >
                  {quietPresence ? "Active" : "Enable"}
                </button>
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-[var(--color-ink-muted)]">
                {quietPresence
                  ? "Simulated Round 1 quiet co-working companion active. Used purely as a behavioral anchor to help start tasks (not clinically verified in RCTs)."
                  : "Optional silent co-working cue (behavioral habit only; no empirical trial evidence claimed)."}
              </p>
            </div>

            {/* Transition to Active Retrieval */}
            <div className="rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-soft)] p-5">
              <p className="text-[14px] font-semibold text-[var(--color-ink)]">
                Ready to check understanding?
              </p>
              <p className="mt-1 text-[13px] text-[var(--color-ink-muted)]">
                Source excerpts close automatically during Active Retrieval so
                you test genuine memory, not recognition.
              </p>
              <button
                type="button"
                onClick={handleFinishSprint}
                className="ui-interactive mt-4 inline-flex h-11 w-full whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 text-[15px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
              >
                <span>Complete &amp; start retrieval</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
