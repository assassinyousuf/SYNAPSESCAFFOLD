"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  EyeOff,
  HelpCircle,
  RotateCw,
  Send,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { RETRIEVAL_FLASHCARDS, RETRIEVAL_QUESTIONS } from "@/lib/demo-data";
import { useScaffold } from "@/lib/scaffold-store";

export default function RetrievalPage() {
  const router = useRouter();
  const { state, submitRetrieval } = useScaffold();

  const activeSprint =
    state.sprints.find((s) => s.id === state.activeSprintId) ?? state.sprints[0];
  const nodeId = activeSprint.nodeId;
  const questions = RETRIEVAL_QUESTIONS[nodeId] ?? RETRIEVAL_QUESTIONS.n3;
  const cards = RETRIEVAL_FLASHCARDS[nodeId] ?? RETRIEVAL_FLASHCARDS.n3;

  const initialFormat =
    state.settings.recallFormat === "mixed"
      ? "quiz"
      : state.settings.recallFormat;
  const [mode, setMode] = useState<"quiz" | "blurting" | "flashcard">(
    initialFormat
  );
  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() && mode !== "flashcard") return;
    const textToEval =
      mode === "flashcard"
        ? "Client sends SYN(seq=500), server replies SYN-ACK(seq=900, ack=501), client finishes with ACK(ack=901) incrementing sequence numbers by +1."
        : answer;
    submitRetrieval(activeSprint.id, mode, textToEval);
    router.push("/evaluation");
  };

  const fillDemoIncomplete = () => {
    setMode("quiz");
    setAnswer(
      "The client sends SYN to the server, and then the server replies with SYN-ACK which closes the connection handshake right away using the same sequence number."
    );
  };

  const fillDemoComplete = () => {
    setMode("quiz");
    setAnswer(
      "1) Client sends SYN with seq = 500 to initiate setup. 2) Server replies with SYN-ACK, choosing server ISN seq = 900 and setting ack = 501 (x + 1 because SYN consumes one sequence number). 3) Client confirms with final ACK carrying ack = 901 (y + 1) to complete bidirectional synchronization."
    );
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-[820px] space-y-6">
        {/* Header & Closed-Notes Reminder */}
        <div className="border-b border-[var(--color-rule)] pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-surface-muted)] px-2.5 py-1 text-[12px] font-medium text-[var(--color-ink)]">
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Source excerpts closed for genuine recall</span>
            </span>
            <Link
              href="/sprint"
              className="text-[13px] font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            >
              Return to Focus Workspace
            </Link>
          </div>
          <h1 className="mt-3 text-[28px] font-bold tracking-tight text-[var(--color-ink)]">
            Active Retrieval
          </h1>
          <p className="mt-1 text-[15px] text-[var(--color-ink-muted)]">
            Sprint: <strong className="text-[var(--color-ink)]">{activeSprint.title}</strong>
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Retrieval mode">
          {(
            [
              { id: "quiz", label: "Guided Concept Quiz" },
              { id: "blurting", label: "Free-Recall Blurting" },
              { id: "flashcard", label: "Active Flashcards" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => setMode(tab.id)}
              className={`ui-interactive h-10 rounded-lg border px-4 text-[14px] font-medium ${
                mode === tab.id
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                  : "border-[var(--color-rule)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Demo Helpers Bar — Clearly marked for live testing */}
        <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface-muted)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[13px] text-[var(--color-ink)]">
              <strong>Live Demo Controls:</strong> Type your own response below,
              or test both adaptive paths directly:
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={fillDemoIncomplete}
                className="ui-interactive h-8 whitespace-nowrap rounded-lg border border-[var(--color-adapt-border)] bg-[var(--color-adapt-soft)] px-3 text-[12px] font-semibold text-[var(--color-adapt)] hover:opacity-90"
              >
                Test misconception
              </button>
              <button
                type="button"
                onClick={fillDemoComplete}
                className="ui-interactive h-8 whitespace-nowrap rounded-lg border border-[var(--color-success-border)] bg-[var(--color-success-soft)] px-3 text-[12px] font-semibold text-[var(--color-success)] hover:opacity-90"
              >
                Test complete answer
              </button>
            </div>
          </div>
        </div>

        {/* Mode Content */}
        {mode === "flashcard" ? (
          <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 sm:p-8">
            <div className="flex items-center justify-between text-[13px] text-[var(--color-ink-muted)]">
              <span className="font-mono-data">
                Card {cardIdx + 1} / {cards.length}
              </span>
              <span className="font-mono-data">{cards[cardIdx].page}</span>
            </div>

            <div className="mt-5 min-h-[150px] rounded-lg bg-[var(--color-paper)] p-6">
              <p className="text-[12px] font-semibold text-[var(--color-accent)]">
                {cardFlipped ? "Source-grounded answer" : "Recall prompt"}
              </p>
              <p className="mt-2 text-[17px] font-medium leading-relaxed text-[var(--color-ink)]">
                {cardFlipped ? cards[cardIdx].back : cards[cardIdx].front}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setCardFlipped((f) => !f)}
                className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 text-[14px] font-medium text-[var(--color-ink)]"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                <span>{cardFlipped ? "Show prompt" : "Reveal answer"}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCardFlipped(false);
                    setCardIdx((i) => (i + 1) % cards.length);
                  }}
                  className="ui-interactive inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--color-rule)] bg-[var(--color-surface)] px-4 text-[14px] font-medium text-[var(--color-ink)]"
                >
                  <span>Next card</span>
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 text-[14px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
                >
                  <span>Log card check</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 sm:p-8"
          >
            <h2 className="text-[18px] font-semibold leading-snug text-[var(--color-ink)]">
              {mode === "blurting"
                ? `Blurting prompt: Write everything you remember about "${activeSprint.title}" before checking your source material.`
                : questions[0].prompt}
            </h2>

            {mode === "quiz" && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-accent)] hover:underline"
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showHint ? "Hide hint" : "Need a small hint?"}</span>
                </button>
                {showHint && (
                  <p className="mt-2 rounded-lg bg-[var(--color-surface-muted)] p-3 text-[13px] text-[var(--color-ink-muted)]">
                    {questions[0].hint}
                  </p>
                )}
              </div>
            )}

            <div className="mt-5">
              <label
                htmlFor="retrieval-response"
                className="block text-[14px] font-medium text-[var(--color-ink)]"
              >
                Your explanation (evaluated strictly against uploaded pages)
              </label>
              <textarea
                id="retrieval-response"
                rows={6}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Write from memory without peeking at the textbook…"
                className="mt-2 w-full rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] p-4 text-[15px] leading-relaxed text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12px] text-[var(--color-ink-muted)]">
                We highlight what you grasped, what is missing, and where to
                focus next.
              </p>
              <button
                type="submit"
                disabled={!answer.trim()}
                className="ui-interactive inline-flex h-11 whitespace-nowrap items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 text-[15px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit for feedback</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </AppShell>
  );
}
