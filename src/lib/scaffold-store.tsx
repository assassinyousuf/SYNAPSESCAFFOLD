"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  CORRECTIVE_ISN_SPRINT,
  INITIAL_STATE,
  RETRIEVAL_QUESTIONS,
} from "./demo-data";
import {
  AdaptationEvent,
  EvaluationResult,
  LearnerSettings,
  ScaffoldState,
  Sprint,
  StudyMaterial,
} from "./types";

const STORAGE_KEY = "synapsescaffold_round1_state_v1";

interface ScaffoldContextValue {
  state: ScaffoldState;
  hydrated: boolean;
  updateSettings: (partial: Partial<LearnerSettings>) => void;
  toggleSprintStep: (sprintId: string, stepId: string) => void;
  setActiveSprint: (sprintId: string) => void;
  startSprint: (sprintId: string) => void;
  completeSprint: (sprintId: string) => void;
  submitRetrieval: (
    sprintId: string,
    format: "quiz" | "blurting" | "flashcard",
    rawAnswer: string
  ) => EvaluationResult;
  loadSampleMaterial: (materialId: string) => void;
  addSimulatedUpload: (file: {
    title: string;
    filename: string;
    fileType: StudyMaterial["fileType"];
    pageCount: number;
    headings: string[];
  }) => void;
  resetDemoState: () => void;
}

const ScaffoldContext = createContext<ScaffoldContextValue | null>(null);

export function ScaffoldProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ScaffoldState>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ScaffoldState;
        if (parsed && parsed.nodes && parsed.sprints) {
          setState(parsed);
        }
      }
    } catch {
      // Fallback cleanly to initial synthetic demo state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted preview browsers
    }
  }, [state, hydrated]);

  const updateSettings = (partial: Partial<LearnerSettings>) => {
    setState((prev) => {
      const nextSettings = { ...prev.settings, ...partial };
      const updatedSprints = prev.sprints.map((sp) =>
        sp.sprintKind === "standard" && partial.sprintDurationMin
          ? { ...sp, estimatedMin: partial.sprintDurationMin }
          : sp
      );
      return {
        ...prev,
        settings: nextSettings,
        sprints: updatedSprints,
      };
    });
  };

  const toggleSprintStep = (sprintId: string, stepId: string) => {
    setState((prev) => ({
      ...prev,
      sprints: prev.sprints.map((sp) =>
        sp.id === sprintId
          ? {
              ...sp,
              steps: sp.steps.map((st) =>
                st.id === stepId ? { ...st, done: !st.done } : st
              ),
            }
          : sp
      ),
    }));
  };

  const setActiveSprint = (sprintId: string) => {
    setState((prev) => ({
      ...prev,
      activeSprintId: sprintId,
    }));
  };

  const startSprint = (sprintId: string) => {
    setState((prev) => {
      const target = prev.sprints.find((s) => s.id === sprintId);
      if (!target) return prev;
      return {
        ...prev,
        activeSprintId: sprintId,
        sprints: prev.sprints.map((s) =>
          s.id === sprintId ? { ...s, status: "active" } : s
        ),
        nodes: prev.nodes.map((n) =>
          n.id === target.nodeId && n.status === "ready"
            ? { ...n, status: "in_progress" }
            : n
        ),
      };
    });
  };

  const completeSprint = (sprintId: string) => {
    setState((prev) => ({
      ...prev,
      sprints: prev.sprints.map((s) =>
        s.id === sprintId
          ? {
              ...s,
              status: "completed",
              steps: s.steps.map((st) => ({ ...st, done: true })),
            }
          : s
      ),
      completedSprintCount: prev.completedSprintCount + 1,
    }));
  };

  const submitRetrieval = (
    sprintId: string,
    format: "quiz" | "blurting" | "flashcard",
    rawAnswer: string
  ): EvaluationResult => {
    const sprint =
      state.sprints.find((s) => s.id === sprintId) ?? state.sprints[0];
    const nodeId = sprint.nodeId;
    const normalized = rawAnswer.toLowerCase();
    const questions = RETRIEVAL_QUESTIONS[nodeId] ?? RETRIEVAL_QUESTIONS.n3;
    const sourceRef = questions[0].sourceRef;

    let understood: string[] = [];
    let missing: string[] = [];
    let incorrect: string[] = [];
    let score = 0;
    let detectedGap: string | null = null;
    let adapted = false;
    let adaptationMessage: string | null = null;

    if (nodeId === "n3") {
      const hasSyn = normalized.includes("syn");
      const hasSynAck =
        normalized.includes("syn-ack") || normalized.includes("syn ack");
      const hasAck = /\back\b/.test(normalized);
      const hasSequence =
        normalized.includes("seq") ||
        normalized.includes("isn") ||
        normalized.includes("sequence");
      const hasIncrement =
        normalized.includes("501") ||
        normalized.includes("901") ||
        normalized.includes("+ 1") ||
        normalized.includes("+1") ||
        normalized.includes("x+1") ||
        normalized.includes("x + 1") ||
        normalized.includes("y+1") ||
        normalized.includes("y + 1") ||
        normalized.includes("increment");
      const hasWrongClaim =
        normalized.includes("only two") ||
        normalized.includes("2 steps") ||
        normalized.includes("udp") ||
        normalized.includes("no ack") ||
        normalized.includes("server closes") ||
        normalized.includes("same sequence");

      if (hasSyn) {
        understood.push(
          "Identified that the client initiates connection establishment with a SYN segment."
        );
      }
      if (hasSynAck && hasAck) {
        understood.push(
          "Recognized the 3-step exchange from SYN to SYN-ACK to the client's final ACK."
        );
      }
      if (hasSequence) {
        understood.push(
          "Mentioned sequence numbers (ISN) carried during handshake exchange."
        );
      }

      if (!hasSyn) {
        missing.push(
          "Did not specify the opening SYN segment sent by the client to propose its Initial Sequence Number."
        );
      }
      if (!hasSynAck || !hasAck) {
        missing.push(
          "Omitted either the server's SYN-ACK reply or the client's closing ACK confirmation."
        );
      }
      if (!hasSequence || !hasIncrement) {
        missing.push(
          "Missed how Initial Sequence Numbers synchronize: SYN consumes 1 unit, so ack = received_seq + 1 (501 and 901)."
        );
      }

      if (hasWrongClaim) {
        incorrect.push(
          "Incorrectly described handshake step count, protocol (TCP vs. UDP), or sequence number reuse."
        );
      }
      if (rawAnswer.trim().length < 25) {
        incorrect.push(
          "Response was too brief to verify bidirectional synchronization across all three handshake segments."
        );
      }

      let points = 0;
      if (hasSyn) points += 0.22;
      if (hasSynAck && hasAck) points += 0.25;
      if (hasSequence) points += 0.23;
      if (hasIncrement) points += 0.3;
      if (hasWrongClaim) points = Math.max(0.15, points - 0.28);
      if (rawAnswer.trim().length < 25) points = Math.min(points, 0.25);

      score = Math.round(points * 100) / 100;

      if (score < 0.72) {
        detectedGap = "Initial Sequence Number (ISN) synchronization (+1 ACK rule)";
        adapted = true;
        adaptationMessage =
          "I noticed your response missed or misstated how SYN-ACK and ACK confirm Initial Sequence Numbers (ack = seq + 1). Instead of unlocking Flow Control, I inserted a focused 8-minute corrective sprint with a worked numeric example.";
      }
    } else {
      const hasRwnd =
        normalized.includes("rwnd") || normalized.includes("window");
      const hasBuffer =
        normalized.includes("buffer") || normalized.includes("overflow");
      if (hasRwnd) {
        understood.push("Correctly referenced the receiver advertised window (rwnd).");
      } else {
        missing.push("Did not reference the rwnd header advertisement field (p. 50).");
      }
      if (hasBuffer) {
        understood.push("Connected flow control to protecting receiver socket buffer capacity.");
      } else {
        missing.push("Omitted how rwnd protects the receiver buffer from overflow.");
      }
      score = hasRwnd && hasBuffer ? 0.88 : hasRwnd || hasBuffer ? 0.52 : 0.25;
      if (score < 0.72) {
        detectedGap = "rwnd buffer calculation";
        adapted = true;
        adaptationMessage =
          "Added a shorter 10-minute review sprint on the rwnd buffer formula before continuing to Congestion Control.";
      }
    }

    const evaluation: EvaluationResult = {
      id: `eval_${Date.now()}`,
      sprintId: sprint.id,
      nodeId,
      format,
      submittedText: rawAnswer,
      understood:
        understood.length > 0
          ? understood
          : ["Attempted active recall from memory without viewing source excerpts."],
      missing,
      incorrect,
      citations: [sourceRef],
      score,
      detectedGap,
      nextAction: adapted
        ? "Complete the 8-minute Corrective Sprint on ISN synchronization, then re-verify."
        : "Proceed to Flow Control & Sliding Window (now unlocked on your roadmap).",
      adapted,
      adaptationMessage,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setState((prev) => {
      let nextNodes = [...prev.nodes];
      let nextSprints = [...prev.sprints];
      let nextActiveSprintId = prev.activeSprintId;
      let nextHistory = [...prev.adaptationHistory];

      if (adapted && nodeId === "n3") {
        nextNodes = nextNodes.map((n) => {
          if (n.id === "n3") {
            return {
              ...n,
              status: "needs_review",
              masteryScore: score,
              attemptCount: n.attemptCount + 1,
            };
          }
          return n;
        });

        const hasCorrective = nextSprints.some(
          (sp) => sp.id === CORRECTIVE_ISN_SPRINT.id
        );
        if (!hasCorrective) {
          nextSprints = [
            { ...CORRECTIVE_ISN_SPRINT, status: "pending" },
            ...nextSprints,
          ];
        } else {
          nextSprints = nextSprints.map((sp) =>
            sp.id === CORRECTIVE_ISN_SPRINT.id
              ? {
                  ...sp,
                  status: "pending",
                  steps: sp.steps.map((st) => ({ ...st, done: false })),
                }
              : sp
          );
        }

        nextActiveSprintId = CORRECTIVE_ISN_SPRINT.id;

        const evt: AdaptationEvent = {
          id: `ad_${Date.now()}`,
          timestamp: "Just now",
          triggerType: "conceptual_gap",
          nodeTitle: "TCP Three-Way Handshake",
          beforeSummary: "15 min standard sprint -> Flow Control locked",
          afterSummary: "Inserted 8 min Corrective Sprint (Fine, Example-heavy)",
          visibleReason:
            adaptationMessage ??
            "Detected gap in Initial Sequence Number synchronization.",
        };
        nextHistory = [evt, ...nextHistory];
      } else if (!adapted && nodeId === "n3") {
        nextNodes = nextNodes.map((n) => {
          if (n.id === "n3") {
            return {
              ...n,
              status: "mastered",
              masteryScore: score,
              attemptCount: n.attemptCount + 1,
            };
          }
          if (n.id === "n4" || n.id === "n5") {
            return { ...n, status: "ready" };
          }
          return n;
        });

        nextActiveSprintId = "sp_n4_flow";

        const evt: AdaptationEvent = {
          id: `ad_${Date.now()}`,
          timestamp: "Just now",
          triggerType: "mastery_achieved",
          nodeTitle: "TCP Three-Way Handshake",
          beforeSummary: "Node 3 in progress / needs reinforcement",
          afterSummary: "Node 3 Mastered -> Unlocked Flow Control & Subnetting",
          visibleReason: `Demonstrated ${Math.round(score * 100)}% grounded retrieval mastery including ISN (+1) synchronization.`,
        };
        nextHistory = [evt, ...nextHistory];
      } else if (!adapted && nodeId === "n4") {
        nextNodes = nextNodes.map((n) =>
          n.id === "n4"
            ? {
                ...n,
                status: "mastered",
                masteryScore: score,
                attemptCount: n.attemptCount + 1,
              }
            : n
        );
      }

      return {
        ...prev,
        nodes: nextNodes,
        sprints: nextSprints,
        activeSprintId: nextActiveSprintId,
        latestEvaluation: evaluation,
        adaptationHistory: nextHistory,
      };
    });

    return evaluation;
  };

  const loadSampleMaterial = (materialId: string) => {
    setState((prev) => ({
      ...prev,
      activeMaterialId: materialId,
    }));
  };

  const addSimulatedUpload = (file: {
    title: string;
    filename: string;
    fileType: StudyMaterial["fileType"];
    pageCount: number;
    headings: string[];
  }) => {
    const newMat: StudyMaterial = {
      id: `mat_${Date.now()}`,
      title: file.title,
      filename: file.filename,
      fileType: file.fileType,
      pageCount: file.pageCount,
      chunkCount: Math.max(6, file.headings.length * 4),
      uploadedAt: "Just added (Round 1 Prototype Preview)",
      headings: file.headings,
    };
    setState((prev) => ({
      ...prev,
      materials: [newMat, ...prev.materials],
      activeMaterialId: newMat.id,
    }));
  };

  const resetDemoState = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState(INITIAL_STATE);
  };

  return (
    <ScaffoldContext.Provider
      value={{
        state,
        hydrated,
        updateSettings,
        toggleSprintStep,
        setActiveSprint,
        startSprint,
        completeSprint,
        submitRetrieval,
        loadSampleMaterial,
        addSimulatedUpload,
        resetDemoState,
      }}
    >
      {children}
    </ScaffoldContext.Provider>
  );
}

export function useScaffold() {
  const ctx = useContext(ScaffoldContext);
  if (!ctx) {
    throw new Error("useScaffold must be used inside ScaffoldProvider");
  }
  return ctx;
}
