"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

export function VisualTimer({
  durationMin,
  onRunningChange,
}: {
  durationMin: number;
  onRunningChange?: (running: boolean) => void;
}) {
  const totalSeconds = Math.max(60, durationMin * 60);
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(Math.max(60, durationMin * 60));
    setRunning(false);
  }, [durationMin]);

  useEffect(() => {
    onRunningChange?.(running);
  }, [running, onRunningChange]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(
    2,
    "0"
  )}`;
  const ratio = Math.max(0, Math.min(1, secondsLeft / totalSeconds));
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
          <svg
            className="h-32 w-32 -rotate-90"
            viewBox="0 0 128 128"
            role="img"
            aria-label={`Visual countdown timer: ${formatted} remaining`}
          >
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="var(--color-surface-muted)"
              strokeWidth="10"
            />
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                transition: "stroke-dashoffset 300ms linear",
              }}
            />
          </svg>
          <span className="font-mono-data absolute text-[24px] font-semibold text-[var(--color-ink)]">
            {formatted}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3">
          <div>
            <p className="text-[14px] font-semibold text-[var(--color-ink)]">
              Externalized sprint clock
            </p>
            <p className="mt-0.5 text-[13px] text-[var(--color-ink-muted)]">
              Target {durationMin} min. Pause, resume, or finish whenever ready.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 text-[14px] font-medium text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
            >
              {running ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>{secondsLeft < totalSeconds ? "Resume" : "Start timer"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(totalSeconds);
              }}
              className="ui-interactive inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 text-[13px] font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
