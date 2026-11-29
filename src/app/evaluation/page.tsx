"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GitBranch,
  Layers,
  Play,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useScaffold } from "@/lib/scaffold-store";

export default function EvaluationPage() {
  const router = useRouter();
  const { state, hydrated, startSprint } = useScaffold();
  const evalResult = state.latestEvaluation;

  if (!hydrated) {
    return (
      <AppShell>
        <div className="h-64 rounded-xl bg-[var(--color-surface-muted)]" />
      </AppShell>
    );
  }

  if (!evalResult) {
    return (
      <AppShell>
        <div className="mx-auto max-w-[680px] rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-8">
          <h1 className="text-[24px] font-bold text-[var(--color-ink)]">
            No retrieval submission yet
          </h1>
          <p className="mt-2 text-[15px] text-[var(--color-ink-muted)]">
            Complete a Focus Sprint and submit a quiz, blurting response, or
            flashcard check to inspect source-grounded evaluation and adaptation.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/retrieval"
              className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 text-[14px] font-semibold text-[var(--color-accent-ink)]"
            >
              <span>Go to Active Retrieval</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/dashboard"
              className="ui-interactive inline-flex h-10 items-center rounded-lg border border-[var(--color-rule)] px-4 text-[14px] font-medium text-[var(--color-ink)]"
            >
              Back to Study Hub
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const nextSprint =
    state.sprints.find((sp) => sp.id === state.activeSprintId) ??
    state.sprints[0];

  const handleLaunchNext = () => {
    startSprint(nextSprint.id);
    router.push("/sprint");
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-[900px] space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-rule)] pb-5">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-[var(--color-ink)]">
              Grounded Evaluation &amp; Adaptation
            </h1>
            <p className="mt-1 text-[14px] text-[var(--color-ink-muted)]">
              Checked against your uploaded textbook excerpts at{" "}
              {evalResult.createdAt}
            </p>
          </div>
          <span
            className={`font-mono-data rounded-md px-3 py-1.5 text-[14px] font-semibold ${
              evalResult.adapted
                ? "bg-[var(--color-adapt-soft)] text-[var(--color-adapt)]"
                : "bg-[var(--color-success-soft)] text-[var(--color-success)]"
            }`}
          >
            Recall coverage: {Math.round(evalResult.score * 100)}%
          </span>
        </div>

        {/* Visible Adaptation Decision Banner */}
        <section
          className={`rounded-xl border p-6 ${
            evalResult.adapted
              ? "border-[var(--color-adapt-border)] bg-[var(--color-adapt-soft)]"
              : "border-[var(--color-success-border)] bg-[var(--color-success-soft)]"
          }`}
        >
          <div className="flex items-start gap-3">
            <GitBranch
              className={`mt-0.5 h-5 w-5 shrink-0 ${
                evalResult.adapted
                  ? "text-[var(--color-adapt)]"
                  : "text-[var(--color-success)]"
              }`}
              aria-hidden="true"
            />
            <div className="flex-1">
              <h2 className="text-[17px] font-bold text-[var(--color-ink)]">
                {evalResult.adapted
                  ? "Roadmap adapted: Corrective micro-sprint inserted"
                  : "Mastery verified: Next roadmap concepts unlocked"}
              </h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-ink)]">
                {evalResult.adapted
                  ? evalResult.adaptationMessage
                  : "Your explanation accurately covered SYN initiation, server ISN selection, and +1 sequence number acknowledgments. Flow Control & Sliding Window and Subnetting are now unlocked."}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleLaunchNext}
                  className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 text-[14px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {evalResult.adapted
                      ? `Start 8-min Corrective Sprint`
                      : `Start ${nextSprint.title}`}
                  </span>
                </button>
                <Link
                  href="/roadmap"
                  className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] px-4 text-[14px] font-medium text-[var(--color-ink)]"
                >
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>View updated roadmap</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5-Part Grounded Feedback Breakdown */}
        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-5">
            <div className="flex items-center gap-2 text-[15px] font-semibold text-[var(--color-success)]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>What you understood correctly</span>
            </div>
            <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[var(--color-ink)]">
              {evalResult.understood.map((item) => (
                <li key={item} className="rounded-lg bg-[var(--color-paper)] p-3">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-5">
            <div className="flex items-center gap-2 text-[15px] font-semibold text-[var(--color-adapt)]">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>What is missing</span>
            </div>
            {evalResult.missing.length > 0 ? (
              <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[var(--color-ink)]">
                {evalResult.missing.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg bg-[var(--color-paper)] p-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[14px] text-[var(--color-ink-muted)]">
                All required conceptual points from the source rubric were
                present.
              </p>
            )}
          </section>
        </div>

        {evalResult.incorrect.length > 0 && (
          <section className="rounded-xl border border-[var(--color-error-border)] bg-[var(--color-error-soft)] p-5">
            <div className="flex items-center gap-2 text-[15px] font-semibold text-[var(--color-error)]">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              <span>What needs correction</span>
            </div>
            <ul className="mt-3 space-y-2 text-[14px] text-[var(--color-ink)]">
              {evalResult.incorrect.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Grounded Citation & Learner Submission */}
        <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-[var(--color-ink)]">
            <BookOpen className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
            <span>Supporting source citation</span>
          </div>
          {evalResult.citations.map((cit) => (
            <blockquote
              key={cit.chunkId}
              className="mt-3 rounded-lg border-l-2 border-[var(--color-accent)] bg-[var(--color-paper)] p-4 text-[14px] leading-relaxed text-[var(--color-ink)]"
            >
              <p className="font-mono-data mb-1 text-[12px] font-medium text-[var(--color-ink-muted)]">
                {cit.section} ({cit.page})
              </p>
              <p>{cit.excerpt}</p>
            </blockquote>
          ))}

          <div className="mt-5 border-t border-[var(--color-rule)] pt-4">
            <p className="text-[12px] font-medium text-[var(--color-ink-muted)]">
              Your submitted recall response
            </p>
            <p className="mt-1 text-[14px] text-[var(--color-ink)]">
              {evalResult.submittedText}
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
