"use client";

import React, { useEffect, useRef, useState } from "react";
import { Info, Volume2, VolumeX } from "lucide-react";
import { useScaffold } from "@/lib/scaffold-store";
import { SoundType } from "@/lib/types";

export function FocusAudioPanel() {
  const { state, updateSettings } = useScaffold();
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.18);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const stopAudio = () => {
    try {
      sourceRef.current?.stop();
      sourceRef.current?.disconnect();
    } catch {
      // already stopped
    }
    sourceRef.current = null;
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopAudio();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => undefined);
      }
    };
  }, []);

  useEffect(() => {
    if (gainRef.current && ctxRef.current) {
      gainRef.current.gain.setTargetAtTime(
        volume * 0.35,
        ctxRef.current.currentTime,
        0.04
      );
    }
  }, [volume]);

  const startNoise = async (mode: "white_noise" | "pink_noise") => {
    stopAudio();
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === "suspended") {
      await ctxRef.current.resume();
    }

    const bufferSize = ctxRef.current.sampleRate * 3;
    const buffer = ctxRef.current.createBuffer(
      1,
      bufferSize,
      ctxRef.current.sampleRate
    );
    const data = buffer.getChannelData(0);

    if (mode === "white_noise") {
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    } else {
      // Paul Kellet's pink noise filter
      let b0 = 0,
        b1 = 0,
        b2 = 0,
        b3 = 0,
        b4 = 0,
        b5 = 0,
        b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
    }

    const source = ctxRef.current.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const gain = ctxRef.current.createGain();
    gain.gain.value = volume * 0.35;

    source.connect(gain);
    gain.connect(ctxRef.current.destination);
    source.start(0);

    sourceRef.current = source;
    gainRef.current = gain;
    setIsPlaying(true);
  };

  const handleSelectMode = async (mode: SoundType) => {
    if (mode === "none") {
      stopAudio();
      updateSettings({ focusSoundsEnabled: false, preferredSoundType: "none" });
      return;
    }
    updateSettings({ focusSoundsEnabled: true, preferredSoundType: mode });
    await startNoise(mode);
  };

  const currentType = state.settings.preferredSoundType;

  return (
    <div className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold text-[var(--color-ink)]">
            Optional focus audio
          </h3>
          <p className="mt-1 text-[13px] text-[var(--color-ink-muted)]">
            Off by default. Synthesized locally in your browser via Web Audio API.
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12px] font-medium ${
            isPlaying
              ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
              : "bg-[var(--color-surface-muted)] text-[var(--color-ink-muted)]"
          }`}
        >
          {isPlaying ? (
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{isPlaying ? "Playing" : "Muted"}</span>
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(
          [
            { key: "none", label: "Off" },
            { key: "pink_noise", label: "Pink noise" },
            { key: "white_noise", label: "White noise" },
          ] as { key: SoundType; label: string }[]
        ).map((opt) => {
          const active =
            (opt.key === "none" && !isPlaying) ||
            (isPlaying && currentType === opt.key);
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => handleSelectMode(opt.key)}
              className={`ui-interactive h-9 rounded-lg border px-3 text-[13px] font-medium ${
                active
                  ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                  : "border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {isPlaying && (
        <div className="mt-4 flex items-center gap-3">
          <label
            htmlFor="focus-audio-volume"
            className="text-[13px] text-[var(--color-ink-muted)]"
          >
            Volume
          </label>
          <input
            id="focus-audio-volume"
            type="range"
            min={0.05}
            max={0.6}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="h-2 w-full accent-[var(--color-accent)]"
          />
        </div>
      )}

      <div className="mt-4 flex items-start gap-2 rounded-lg bg-[var(--color-surface-muted)] p-3 text-[12px] leading-relaxed text-[var(--color-ink-muted)]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>
          Evidence note (Nigg et al., 2024): White or pink noise helped attention
          tasks in ADHD groups (g = 0.25) but slightly hindered neurotypical
          groups (g = -0.21). Turn off immediately if distracting; brown noise is
          omitted as untested in trials.
        </span>
      </div>
    </div>
  );
}
