"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Shield } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useScaffold } from "@/lib/scaffold-store";
import {
  BreakdownLevel,
  ExplanationStyle,
  RecallFormat,
  ReminderIntensity,
} from "@/lib/types";

export default function OnboardingPage() {
  const router = useRouter();
  const { state, updateSettings } = useScaffold();
  const [step, setStep] = useState(1);

  const [consentChecked, setConsentChecked] = useState(true);
  const [duration, setDuration] = useState(state.settings.sprintDurationMin);
  const [breakdown, setBreakdown] = useState<BreakdownLevel>(
    state.settings.breakdownLevel
  );
  const [style, setStyle] = useState<ExplanationStyle>(
    state.settings.explanationStyle
  );
  const [recall, setRecall] = useState<RecallFormat>(
    state.settings.recallFormat
  );
  const [reminders, setReminders] = useState<ReminderIntensity>(
    state.settings.reminderIntensity
  );

  const finishSetup = () => {
    updateSettings({
      sprintDurationMin: duration,
      breakdownLevel: breakdown,
      explanationStyle: style,
      recallFormat: recall,
      reminderIntensity: reminders,
      onboardingCompleted: true,
    });
    router.push("/dashboard");
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-[780px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-rule)] pb-5">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-[var(--color-ink)]">
              Learner pacing &amp; scaffold setup
            </h1>
            <p className="mt-1 text-[15px] text-[var(--color-ink-muted)]">
              Step {step} of 4: Translate your study habits into editable
              session defaults.
            </p>
          </div>
          <span className="font-mono-data rounded-md bg-[var(--color-surface-muted)] px-3 py-1.5 text-[13px] font-medium text-[var(--color-ink)]">
            {step} / 4
          </span>
        </div>

        {/* Step Progress Bar */}
        <div
          className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={4}
        >
          <div
            className="h-full bg-[var(--color-accent)] transition-transform duration-200"
            style={{
              width: "100%",
              transform: `scaleX(${step / 4})`,
              transformOrigin: "left",
            }}
          />
        </div>

        <div className="mt-8 rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[20px] font-semibold text-[var(--color-ink)]">
                  How long feels comfortable before losing momentum?
                </h2>
                <p className="mt-1 text-[14px] text-[var(--color-ink-muted)]">
                  You can always pause, extend, or finish early inside a Focus
                  Sprint.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-4">
                {[10, 15, 20, 30].map((min) => (
                  <button
                    key={min}
                    type="button"
                    onClick={() => setDuration(min)}
                    className={`ui-interactive flex flex-col items-start rounded-lg border p-4 text-left ${
                      duration === min
                        ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-ink)]"
                        : "border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    <span className="font-mono-data text-[22px] font-semibold text-[var(--color-ink)]">
                      {min}m
                    </span>
                    <span className="mt-1 text-[13px]">
                      {min === 10
                        ? "Low friction start"
                        : min === 15
                        ? "Balanced sprint"
                        : min === 20
                        ? "Deep topic block"
                        : "Extended session"}
                    </span>
                  </button>
                ))}
              </div>

              <div className="rounded-lg bg-[var(--color-surface-muted)] p-4">
                <div className="flex items-start gap-3">
                  <Shield
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <div className="text-[13px] leading-relaxed text-[var(--color-ink-muted)]">
                    <p className="font-medium text-[var(--color-ink)]">
                      Privacy &amp; non-diagnostic commitment
                    </p>
                    <p className="mt-1">
                      SynapseScaffold translates self-reported friction into
                      practical sprint sizing. It never screens for, diagnoses,
                      or labels medical conditions.
                    </p>
                    <label className="mt-3 flex cursor-pointer items-center gap-2 text-[var(--color-ink)]">
                      <input
                        type="checkbox"
                        checked={consentChecked}
                        onChange={(e) => setConsentChecked(e.target.checked)}
                        className="h-4 w-4 accent-[var(--color-accent)]"
                      />
                      <span>
                        I understand these settings adjust study workflow only
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[20px] font-semibold text-[var(--color-ink)]">
                  How finely should chapters be broken into steps?
                </h2>
                <p className="mt-1 text-[14px] text-[var(--color-ink-muted)]">
                  Finer decomposition externalizes planning when large tasks
                  feel hard to start.
                </p>
              </div>

              <div className="space-y-3">
                {(
                  [
                    {
                      id: "fine",
                      title: "Fine micro-steps (Recommended for tough topics)",
                      desc: "2–3 concrete checklist actions per 10–15 min sprint with explicit completion conditions.",
                    },
                    {
                      id: "medium",
                      title: "Medium chunks",
                      desc: "3–4 steps spanning a focused section and worked example.",
                    },
                    {
                      id: "coarse",
                      title: "Coarse milestones",
                      desc: "Broader section objectives for material you already grasp.",
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBreakdown(item.id)}
                    className={`ui-interactive w-full rounded-lg border p-4 text-left ${
                      breakdown === item.id
                        ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]"
                        : "border-[var(--color-rule)] bg-[var(--color-paper)] hover:border-[var(--color-ink-muted)]"
                    }`}
                  >
                    <p className="text-[15px] font-semibold text-[var(--color-ink)]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--color-ink-muted)]">
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[20px] font-semibold text-[var(--color-ink)]">
                  Preferred explanations and retrieval format
                </h2>
                <p className="mt-1 text-[14px] text-[var(--color-ink-muted)]">
                  Every sprint transitions into active retrieval rather than
                  passive rereading.
                </p>
              </div>

              <div>
                <p className="text-[14px] font-medium text-[var(--color-ink)]">
                  Explanation complexity
                </p>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      { id: "concise", label: "Concise", sub: "Direct rules first" },
                      {
                        id: "example-heavy",
                        label: "Example-heavy",
                        sub: "Concrete numeric traces",
                      },
                      {
                        id: "detailed",
                        label: "Detailed",
                        sub: "Step-by-step rationale",
                      },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStyle(opt.id)}
                      className={`ui-interactive rounded-lg border p-3.5 text-left ${
                        style === opt.id
                          ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]"
                          : "border-[var(--color-rule)] bg-[var(--color-paper)]"
                      }`}
                    >
                      <p className="text-[14px] font-semibold text-[var(--color-ink)]">
                        {opt.label}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[var(--color-ink-muted)]">
                        {opt.sub}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[14px] font-medium text-[var(--color-ink)]">
                  Default active recall mode
                </p>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      {
                        id: "quiz",
                        label: "Guided Concept Quiz",
                        sub: "Targeted short-answer questions checked against page citations",
                      },
                      {
                        id: "blurting",
                        label: "Free-Recall Blurting",
                        sub: "Write everything recalled on a blank sheet, then check gaps",
                      },
                      {
                        id: "flashcard",
                        label: "Active Flashcards",
                        sub: "Prompt -> mental retrieval -> reveal source answer",
                      },
                      {
                        id: "mixed",
                        label: "Mixed Rotation",
                        sub: "Varies format across sprints to maintain novelty",
                      },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRecall(opt.id)}
                      className={`ui-interactive rounded-lg border p-3.5 text-left ${
                        recall === opt.id
                          ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]"
                          : "border-[var(--color-rule)] bg-[var(--color-paper)]"
                      }`}
                    >
                      <p className="text-[14px] font-semibold text-[var(--color-ink)]">
                        {opt.label}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[var(--color-ink-muted)]">
                        {opt.sub}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[20px] font-semibold text-[var(--color-ink)]">
                  Your operational scaffold profile
                </h2>
                <p className="mt-1 text-[14px] text-[var(--color-ink-muted)]">
                  No diagnostic labels, only concrete workflow settings you can
                  adjust anytime.
                </p>
              </div>

              <div>
                <p className="text-[14px] font-medium text-[var(--color-ink)]">
                  Session check-in reminders
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(["none", "gentle", "firm"] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setReminders(level)}
                      className={`ui-interactive h-9 rounded-lg border px-4 text-[13px] font-medium capitalize ${
                        reminders === level
                          ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                          : "border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-muted)]"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <dl className="grid gap-4 rounded-lg bg-[var(--color-surface-muted)] p-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[12px] text-[var(--color-ink-muted)]">
                    Sprint target duration
                  </dt>
                  <dd className="font-mono-data mt-0.5 text-[15px] font-semibold text-[var(--color-ink)]">
                    {duration} minutes
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--color-ink-muted)]">
                    Task breakdown level
                  </dt>
                  <dd className="mt-0.5 text-[15px] font-semibold capitalize text-[var(--color-ink)]">
                    {breakdown}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--color-ink-muted)]">
                    Explanation style
                  </dt>
                  <dd className="mt-0.5 text-[15px] font-semibold capitalize text-[var(--color-ink)]">
                    {style}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--color-ink-muted)]">
                    Default recall &amp; focus audio
                  </dt>
                  <dd className="mt-0.5 text-[15px] font-semibold capitalize text-[var(--color-ink)]">
                    {recall} / Audio off by default
                  </dd>
                </div>
              </dl>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-[var(--color-rule)] pt-5">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 text-[14px] font-medium text-[var(--color-ink)] hover:border-[var(--color-ink-muted)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>
            ) : (
              <span />
            )}

            {step < 4 ? (
              <button
                type="button"
                disabled={step === 1 && !consentChecked}
                onClick={() => setStep((s) => s + 1)}
                className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 text-[14px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={finishSetup}
                className="ui-interactive inline-flex h-10 whitespace-nowrap items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 text-[14px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Apply &amp; open Study Hub</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
