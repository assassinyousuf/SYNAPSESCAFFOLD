"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  FileUp,
  Info,
  Layers,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useScaffold } from "@/lib/scaffold-store";
import { StudyMaterial } from "@/lib/types";

const PIPELINE_STEPS = [
  "Parsing file & preserving page metadata",
  "Extracting sections and key concepts",
  "Mapping prerequisite dependencies",
  "Building starter micro-sprint roadmap",
];

export default function UploadPage() {
  const { state, loadSampleMaterial, addSimulatedUpload } = useScaffold();
  const [processingStage, setProcessingStage] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const activeMaterial =
    state.materials.find((m) => m.id === state.activeMaterialId) ??
    state.materials[0];

  const runSimulatedPipeline = (cb: () => void) => {
    setProcessingStage(0);
    setStatusMessage(null);
    let stage = 0;
    const timer = window.setInterval(() => {
      stage += 1;
      if (stage >= PIPELINE_STEPS.length) {
        window.clearInterval(timer);
        setProcessingStage(null);
        cb();
      } else {
        setProcessingStage(stage);
      }
    }, 350);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = (file.name.split(".").pop()?.toLowerCase() ?? "pdf") as StudyMaterial["fileType"];
    const allowed: StudyMaterial["fileType"][] = ["pdf", "docx", "pptx", "txt", "md"];
    const fileType = allowed.includes(ext) ? ext : "pdf";

    let extractedHeadings: string[] = [
      `1. Core definitions from ${file.name} (pp. 1–4)`,
      "2. Foundational mechanisms & relationships (pp. 5–9)",
      "3. Applied problem scenarios & verification (pp. 10–14)",
    ];

    if (fileType === "txt" || fileType === "md") {
      try {
        const text = await file.text();
        const lines = text
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter((l) => l.startsWith("#") || (l.length > 8 && l.length < 72))
          .slice(0, 5);
        if (lines.length >= 2) {
          extractedHeadings = lines.map(
            (l, i) => `${l.replace(/^#+\s*/, "")} (Section ${i + 1})`
          );
        }
      } catch {
        // Fallback to default extracted headings
      }
    }

    runSimulatedPipeline(() => {
      addSimulatedUpload({
        title: file.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " "),
        filename: file.name,
        fileType,
        pageCount: Math.max(4, Math.min(48, Math.round(file.size / 18000) || 12)),
        headings: extractedHeadings,
      });
      setStatusMessage(
        fileType === "txt" || fileType === "md"
          ? `Read local headings from ${file.name} in browser memory. Backend RAG indexing activates in Round 3.`
          : `Queued ${file.name} in Round 1 UI preview. Full PDF/DOCX/PPTX extraction runs via FastAPI starting Dec 11.`
      );
    });
  };

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="border-b border-[var(--color-rule)] pb-6">
          <h1 className="text-[28px] font-bold tracking-tight text-[var(--color-ink)]">
            Material Intelligence
          </h1>
          <p className="mt-1 max-w-[65ch] text-[15px] text-[var(--color-ink-muted)]">
            Upload your syllabus chapter, lecture deck, or notes. SynapseScaffold
            extracts structure, preserves page references, and builds a
            prerequisite-ordered concept map instead of a passive summary.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Upload & Sample Selection */}
          <section className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
              <h2 className="text-[17px] font-semibold text-[var(--color-ink)]">
                Add study material
              </h2>
              <p className="mt-1 text-[13px] text-[var(--color-ink-muted)]">
                Supports PDF, DOCX, PPTX, TXT, and Markdown.
              </p>

              <label className="ui-interactive mt-4 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[var(--color-accent)] bg-[var(--color-paper)] px-5 py-8 text-center hover:bg-[var(--color-accent-soft)]">
                <FileUp
                  className="h-7 w-7 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span className="mt-2.5 text-[14px] font-semibold text-[var(--color-ink)]">
                  Select a local file to preview pipeline
                </span>
                <span className="mt-1 text-[12px] text-[var(--color-ink-muted)]">
                  .txt and .md headings parse directly in browser
                </span>
                <input
                  type="file"
                  accept=".pdf,.docx,.pptx,.txt,.md"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              {processingStage !== null && (
                <div className="mt-5 space-y-2 rounded-lg bg-[var(--color-surface-muted)] p-4">
                  <p className="text-[13px] font-semibold text-[var(--color-ink)]">
                    Extracting learning structure…
                  </p>
                  {PIPELINE_STEPS.map((label, idx) => (
                    <div
                      key={label}
                      className={`flex items-center gap-2 text-[13px] ${
                        idx <= processingStage
                          ? "font-medium text-[var(--color-accent)]"
                          : "text-[var(--color-ink-muted)]"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              )}

              {statusMessage && (
                <div className="mt-4 flex items-start gap-2 rounded-lg bg-[var(--color-accent-soft)] p-3.5 text-[13px] text-[var(--color-ink)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
              <h2 className="text-[16px] font-semibold text-[var(--color-ink)]">
                Loaded materials
              </h2>
              <div className="mt-3 space-y-2.5">
                {state.materials.map((mat) => {
                  const selected = mat.id === activeMaterial.id;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => loadSampleMaterial(mat.id)}
                      className={`ui-interactive flex w-full items-start justify-between gap-3 rounded-lg border p-3.5 text-left ${
                        selected
                          ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]"
                          : "border-[var(--color-rule)] bg-[var(--color-paper)] hover:border-[var(--color-ink-muted)]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-[var(--color-ink)]">
                          {mat.title}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[var(--color-ink-muted)]">
                          {mat.filename} ({mat.pageCount} pages)
                        </p>
                      </div>
                      <span className="shrink-0 rounded bg-[var(--color-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-ink-muted)]">
                        {mat.fileType.toUpperCase()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Extracted Structure & Topic Map */}
          <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-rule)] pb-4">
              <div>
                <h2 className="text-[19px] font-semibold text-[var(--color-ink)]">
                  Extracted topic &amp; prerequisite structure
                </h2>
                <p className="mt-1 text-[13px] text-[var(--color-ink-muted)]">
                  {activeMaterial.title} ({activeMaterial.chunkCount} grounded
                  source chunks preserved)
                </p>
              </div>
              <Link
                href="/roadmap"
                className="ui-interactive inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 text-[14px] font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Open Learning Roadmap</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 space-y-3">
              {activeMaterial.headings.map((heading, idx) => (
                <div
                  key={heading}
                  className="flex items-start gap-3 rounded-lg border border-[var(--color-rule)] bg-[var(--color-paper)] p-4"
                >
                  <span className="font-mono-data mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[var(--color-surface-muted)] text-[12px] font-semibold text-[var(--color-ink)]">
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold text-[var(--color-ink)]">
                      {heading}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[var(--color-ink-muted)]">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {idx === 0
                          ? "Foundational concept (no prerequisite)"
                          : `Depends on concept ${idx}`}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
