"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      {/* Minimal Header */}
      <header className="border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[16px] font-semibold tracking-tight text-[var(--color-ink)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>SynapseScaffold</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/onboarding"
              className="ui-interactive hidden h-9 items-center rounded-lg px-3 text-[14px] font-medium text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-ink)] sm:inline-flex"
            >
              Learner setup
            </Link>
            <Link
              href="/dashboard"
              className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 text-[14px] font-medium text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
            >
              <span>Open prototype</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Hero — Visible above the fold at 1280x800 */}
        <section className="grid gap-10 py-14 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="lg:col-span-6">
            <h1 className="head-balance text-[38px] font-bold leading-[1.1] tracking-tight text-[var(--color-ink)] sm:text-[48px]">
              Turn dense textbooks into one clear next sprint.
            </h1>
            <p className="measure-prose mt-5 text-[17px] leading-[1.6] text-[var(--color-ink-muted)]">
              SynapseScaffold extracts prerequisite structure from your own
              lecture slides and PDFs, guides focused study sprints, tests
              active recall, and adapts the next task when you stumble.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="ui-interactive inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 text-[15px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
              >
                <span>Try interactive prototype</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/onboarding"
                className="ui-interactive inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] px-5 text-[15px] font-medium text-[var(--color-ink)] hover:border-[var(--color-ink-muted)]"
              >
                <span>Configure pacing first</span>
              </Link>
            </div>

            <p className="mt-6 text-[13px] text-[var(--color-ink-muted)]">
              Educational technology scaffold aligned with UN SDG 4.4 and 4.7. Not
              a medical device or diagnostic tool.
            </p>
          </div>

          {/* Signature Product Specimen: Live Adaptive Loop Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
              <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-4">
                <div>
                  <p className="text-[13px] font-medium text-[var(--color-ink-muted)]">
                    Active Course Material
                  </p>
                  <p className="mt-0.5 text-[16px] font-semibold text-[var(--color-ink)]">
                    Computer Networking: Transport Layer &amp; TCP (pp. 42–58)
                  </p>
                </div>
                <span className="font-mono-data rounded-md bg-[var(--color-surface-muted)] px-2.5 py-1 text-[12px] text-[var(--color-ink)]">
                  p. 48
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14px] font-semibold text-[var(--color-ink)]">
                      1. Sprint completed: TCP Three-Way Handshake
                    </p>
                    <p className="mt-0.5 text-[13px] text-[var(--color-ink-muted)]">
                      15 min externalized timer with 3 source-cited micro-steps.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Sparkles
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-adapt)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14px] font-semibold text-[var(--color-ink)]">
                      2. Retrieval detected missing ISN synchronization
                    </p>
                    <p className="mt-0.5 text-[13px] text-[var(--color-ink-muted)]">
                      Evaluated against p. 48: missed why SYN-ACK sets ack =
                      client_isn + 1.
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-[var(--color-adapt-border)] bg-[var(--color-adapt-soft)] p-4">
                  <p className="text-[13px] font-semibold text-[var(--color-adapt)]">
                    3. Visible roadmap adaptation
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--color-ink)]">
                    Inserted an 8-minute Corrective Sprint on Initial Sequence
                    Numbers before advancing to Flow Control.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Loop Table / Structure — avoiding generic 3-icon-cards */}
        <section className="border-t border-[var(--color-rule)] py-14">
          <div className="max-w-[68ch]">
            <h2 className="text-[28px] font-bold tracking-tight text-[var(--color-ink)]">
              Built to externalize planning, not replace thinking
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[var(--color-ink-muted)]">
              Passive PDF summarizers create an illusion of competence.
              SynapseScaffold guides learners from structured decomposition into
              source-grounded retrieval.
            </p>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-[var(--color-rule)] bg-[var(--color-rule)] md:grid-cols-2">
            <div className="bg-[var(--color-surface)] p-6">
              <div className="flex items-center gap-2.5 text-[15px] font-semibold text-[var(--color-ink)]">
                <Layers className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Structure over raw summaries</span>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
                Extracts concepts, preserves exact page references, and orders
                prerequisites so you never attempt an advanced theorem before its
                foundation.
              </p>
            </div>

            <div className="bg-[var(--color-surface)] p-6">
              <div className="flex items-center gap-2.5 text-[15px] font-semibold text-[var(--color-ink)]">
                <Timer className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Point-of-performance focus workspace</span>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
                One visible sprint objective, an externalized countdown clock,
                and 2 to 5 concrete action steps, never forcing rigid break
                lockouts.
              </p>
            </div>

            <div className="bg-[var(--color-surface)] p-6">
              <div className="flex items-center gap-2.5 text-[15px] font-semibold text-[var(--color-ink)]">
                <GitBranch className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Retrieval-driven adaptation</span>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
                Quizzes, free-recall blurting, and flashcards are checked directly
                against your uploaded text. Misunderstandings trigger smaller
                corrective sprints.
              </p>
            </div>

            <div className="bg-[var(--color-surface)] p-6">
              <div className="flex items-center gap-2.5 text-[15px] font-semibold text-[var(--color-ink)]">
                <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Research-informed, strictly non-diagnostic</span>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
                Operational settings translate pacing preferences without
                medical labels. Focus audio stays off by default with clear
                evidence disclosures.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--color-rule)] py-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 text-[13px] text-[var(--color-ink-muted)] sm:px-8">
          <p>
            SynapseScaffold: Aethermind 2026 Round 1 Static UI Prototype
            (Synthetic Demo Data)
          </p>
          <div className="flex items-center gap-5">
            <Link href="/dashboard" className="hover:text-[var(--color-ink)]">
              Study Hub
            </Link>
            <Link href="/roadmap" className="hover:text-[var(--color-ink)]">
              Roadmap
            </Link>
            <Link href="/sprint" className="hover:text-[var(--color-ink)]">
              Focus Sprint
            </Link>
            <Link href="/settings" className="hover:text-[var(--color-ink)]">
              Preferences
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
