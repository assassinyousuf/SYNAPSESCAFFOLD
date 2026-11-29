"use client";

import React from "react";
import { RotateCcw, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useScaffold } from "@/lib/scaffold-store";
import {
  BreakdownLevel,
  ExplanationStyle,
  RecallFormat,
  ReminderIntensity,
} from "@/lib/types";

export default function SettingsPage() {
  const { state, updateSettings, resetDemoState } = useScaffold();
  const s = state.settings;

  return (
    <AppShell>
      <div className="mx-auto max-w-[880px] space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-rule)] pb-6">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-[var(--color-ink)]">
              Operational Preferences &amp; Transparency
            </h1>
            <p className="mt-1 text-[15px] text-[var(--color-ink-muted)]">
              You remain in full control of pacing, task granularity, and audio
              tools at every stage.
            </p>
          </div>

          <button
            type="button"
            onClick={resetDemoState}
            className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] px-4 text-[13px] font-medium text-[var(--color-ink)] hover:border-[var(--color-ink-muted)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset demo state</span>
          </button>
        </div>

        {/* Editable Operational Controls */}
        <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 space-y-6">
          <h2 className="text-[18px] font-semibold text-[var(--color-ink)]">
            Learning session controls
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="pref-duration"
                className="block text-[14px] font-medium text-[var(--color-ink)]"
              >
                Preferred sprint duration
              </label>
              <select
                id="pref-duration"
                value={s.sprintDurationMin}
                onChange={(e) =>
                  updateSettings({ sprintDurationMin: Number(e.target.value) })
                }
                className="mt-2 h-10 w-full rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 text-[14px] text-[var(--color-ink)]"
              >
                <option value={10}>10 minutes (low-friction start)</option>
                <option value={15}>15 minutes (recommended default)</option>
                <option value={20}>20 minutes</option>
                <option value={30}>30 minutes</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="pref-breakdown"
                className="block text-[14px] font-medium text-[var(--color-ink)]"
              >
                Task breakdown level
              </label>
              <select
                id="pref-breakdown"
                value={s.breakdownLevel}
                onChange={(e) =>
                  updateSettings({
                    breakdownLevel: e.target.value as BreakdownLevel,
                  })
                }
                className="mt-2 h-10 w-full rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 text-[14px] text-[var(--color-ink)]"
              >
                <option value="fine">Fine (2–3 concrete steps)</option>
                <option value="medium">Medium (3–4 steps)</option>
                <option value="coarse">Coarse milestones</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="pref-style"
                className="block text-[14px] font-medium text-[var(--color-ink)]"
              >
                Explanation style
              </label>
              <select
                id="pref-style"
                value={s.explanationStyle}
                onChange={(e) =>
                  updateSettings({
                    explanationStyle: e.target.value as ExplanationStyle,
                  })
                }
                className="mt-2 h-10 w-full rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 text-[14px] text-[var(--color-ink)]"
              >
                <option value="example-heavy">Example-heavy</option>
                <option value="concise">Concise</option>
                <option value="detailed">Detailed</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="pref-recall"
                className="block text-[14px] font-medium text-[var(--color-ink)]"
              >
                Preferred retrieval format
              </label>
              <select
                id="pref-recall"
                value={s.recallFormat}
                onChange={(e) =>
                  updateSettings({
                    recallFormat: e.target.value as RecallFormat,
                  })
                }
                className="mt-2 h-10 w-full rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 text-[14px] text-[var(--color-ink)]"
              >
                <option value="quiz">Guided Concept Quiz</option>
                <option value="blurting">Free-Recall Blurting</option>
                <option value="flashcard">Active Flashcards</option>
                <option value="mixed">Mixed Rotation</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="pref-reminder"
                className="block text-[14px] font-medium text-[var(--color-ink)]"
              >
                Reminder intensity
              </label>
              <select
                id="pref-reminder"
                value={s.reminderIntensity}
                onChange={(e) =>
                  updateSettings({
                    reminderIntensity: e.target.value as ReminderIntensity,
                  })
                }
                className="mt-2 h-10 w-full rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 text-[14px] text-[var(--color-ink)]"
              >
                <option value="none">None</option>
                <option value="gentle">Gentle check-ins</option>
                <option value="firm">Firm pacing cues</option>
              </select>
            </div>
          </div>
        </section>

        {/* Full Adaptation History */}
        <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
          <h2 className="text-[18px] font-semibold text-[var(--color-ink)]">
            Adaptation history
          </h2>
          <p className="mt-1 text-[13px] text-[var(--color-ink-muted)]">
            Every adjustment made by the Adaptive Engine is logged with its
            observable reason.
          </p>

          <div className="mt-4 divide-y divide-[var(--color-rule)]">
            {state.adaptationHistory.map((evt) => (
              <div key={evt.id} className="py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[var(--color-ink)]">
                    {evt.nodeTitle}
                  </p>
                  <span className="font-mono-data text-[12px] text-[var(--color-ink-muted)]">
                    {evt.timestamp}
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-[var(--color-ink-muted)]">
                  {evt.visibleReason}
                </p>
                <p className="mt-1 text-[12px] font-medium text-[var(--color-ink)]">
                  {evt.beforeSummary} → {evt.afterSummary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Ethical & Research Guardrails Notice */}
        <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface-muted)] p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]"
              aria-hidden="true"
            />
            <div className="space-y-2 text-[13px] leading-relaxed text-[var(--color-ink-muted)]">
              <p className="text-[15px] font-semibold text-[var(--color-ink)]">
                Research transparency &amp; non-diagnostic policy
              </p>
              <p>
                SynapseScaffold is an educational support tool informed by
                active recall, organizational skills research (e.g., HOPS/OTMP),
                and point-of-performance cognitive scaffolding. It does not
                diagnose medical conditions, does not deliver clinical therapy,
                and relies exclusively on synthetic sample data in this Round 1
                static UI prototype.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
