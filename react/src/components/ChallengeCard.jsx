import React, { useState } from "react";
import { submitFlag } from "../data/api.js";

const DIFF_STYLES = {
  Easy: {
    color: "#00ff88",
    border: "rgba(0,255,136,0.3)",
    bg: "rgba(0,255,136,0.07)",
  },
  Medium: {
    color: "#ffaa00",
    border: "rgba(255,170,0,0.3)",
    bg: "rgba(255,170,0,0.07)",
  },
  Hard: {
    color: "#ff3a3a",
    border: "rgba(255,58,58,0.3)",
    bg: "rgba(255,58,58,0.07)",
  },
};

export default function ChallengeCard({
  challenge,
  solved,
  unlocked,
  onSolve,
}) {
  const [flagInput, setFlagInput] = useState("");
  const [feedback, setFeedback] = useState(null); // { type: "correct"|"incorrect"|"loading", msg: string }
  const [loading, setLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const diffKey = challenge.difficulty || "Easy";
  const diff = DIFF_STYLES[diffKey] ?? DIFF_STYLES.Easy;

  const handleSubmit = async () => {
    if (!flagInput.trim() || loading) return;
    setLoading(true);
    setFeedback({ type: "loading", msg: "> Verifying flag against server..." });
    try {
      const result = await submitFlag(challenge.id, flagInput.trim());
      if (result.correct) {
        setFeedback({ type: "correct", msg: result.message });
        setTimeout(() => onSolve(challenge.id), 600);
      } else {
        setFeedback({ type: "incorrect", msg: result.message });
      }
    } catch (err) {
      setFeedback({ type: "incorrect", msg: `[-] Error: ${err.message}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="clip-cyber relative flex flex-col transition-all duration-200 hover:-translate-y-1"
      style={{
        background: "var(--card)",
        border: `1px solid ${solved ? "rgba(0,255,136,0.4)" : "var(--border)"}`,
        padding: "1.5rem",
        boxShadow: solved ? "0 0 20px rgba(0,255,136,0.08)" : "none",
        opacity: unlocked ? 1 : 0.45,
        pointerEvents: unlocked ? "auto" : "none",
      }}
    >
      {/* Top neon bar when solved */}
      {solved && (
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: "var(--neon)" }}
        />
      )}

      {/* Corner decorations */}
      <div
        className="absolute top-2 left-2 w-3 h-3"
        style={{
          borderTop: "1px solid rgba(0,255,136,0.3)",
          borderLeft: "1px solid rgba(0,255,136,0.3)",
        }}
      />
      <div
        className="absolute bottom-2 right-2 w-3 h-3"
        style={{
          borderBottom: "1px solid rgba(0,255,136,0.3)",
          borderRight: "1px solid rgba(0,255,136,0.3)",
        }}
      />

      {/* Lock overlay */}
      {!unlocked && (
        <div
          className="absolute inset-0 flex items-center justify-center font-display text-xs tracking-[3px]"
          style={{ color: "var(--muted)", background: "rgba(8,11,15,0.7)" }}
        >
          🔒 SOLVE PREVIOUS CHALLENGE
        </div>
      )}

      {/* Header row */}
      <div className="flex justify-between items-start mb-3">
        <span className="font-mono text-xs" style={{ color: "var(--neon)" }}>
          challenge.{challenge.id}
        </span>
        <span
          className="font-mono text-[10px] tracking-[2px] px-2.5 py-0.5 rounded-sm border"
          style={{
            color: diff.color,
            borderColor: diff.border,
            background: diff.bg,
          }}
        >
          {diffKey}
        </span>
      </div>

      {/* Title */}
      <h3
        className="font-display font-bold text-base mb-2 tracking-wide"
        style={{ color: "#fff" }}
      >
        {challenge.name}
      </h3>

      {/* Description */}
      <p
        className="text-sm mb-4 font-light leading-relaxed"
        style={{ color: "var(--muted)" }}
      >
        {challenge.description}
      </p>

      {/* Divider */}
      <div
        className="mb-4"
        style={{ height: "1px", background: "var(--border)" }}
      />

      {/* Solved state */}
      {solved ? (
        <div
          className="flex items-center gap-2 font-mono text-xs px-3 py-2 rounded-sm border"
          style={{
            color: "var(--neon)",
            borderColor: "rgba(0,255,136,0.2)",
            background: "rgba(0,255,136,0.05)",
          }}
        >
          <span className="text-base">✓</span> CHALLENGE COMPLETED — FLAG
          ACCEPTED
        </div>
      ) : (
        <>
          {/* Flag input label */}
          <div
            className="font-mono text-[10px] tracking-[2px] mb-2 uppercase"
            style={{ color: "var(--muted)" }}
          >
            Submit Flag
          </div>

          {/* Input + button row */}
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={flagInput}
              onChange={(e) => setFlagInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="CTF{...}"
              disabled={loading}
              className="flex-1 font-mono text-sm px-3 py-2 outline-none rounded-sm transition-all duration-200 disabled:opacity-50"
              style={{
                background: "var(--bg2)",
                border: "1px solid var(--border)",
                color: "var(--neon)",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--neon)";
                e.target.style.boxShadow = "0 0 8px rgba(0,255,136,0.15)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--border)";
                e.target.style.boxShadow = "none";
              }}
            />
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="font-mono text-xs tracking-[1px] px-4 py-2 border rounded-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: "rgba(0,255,136,0.08)",
                borderColor: "rgba(0,255,136,0.3)",
                color: "var(--neon)",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.background = "rgba(0,255,136,0.18)";
                  e.target.style.boxShadow = "0 0 12px rgba(0,255,136,0.2)";
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(0,255,136,0.08)";
                e.target.style.boxShadow = "none";
              }}
            >
              {loading ? (
                <span
                  className="inline-block w-3.5 h-3.5 rounded-full border-2 animate-spin"
                  style={{
                    borderColor: "rgba(0,212,255,0.2)",
                    borderTopColor: "var(--neon3)",
                  }}
                />
              ) : (
                "SUBMIT"
              )}
            </button>
          </div>

          {/* Feedback message */}
          {feedback && (
            <div
              className="font-mono text-xs px-3 py-2 rounded-sm mb-2"
              style={{
                color:
                  feedback.type === "correct"
                    ? "var(--neon)"
                    : feedback.type === "loading"
                      ? "var(--neon3)"
                      : "#ff3a3a",
                background:
                  feedback.type === "correct"
                    ? "rgba(0,255,136,0.06)"
                    : feedback.type === "loading"
                      ? "rgba(0,212,255,0.06)"
                      : "rgba(255,58,58,0.06)",
                borderLeft: `2px solid ${
                  feedback.type === "correct"
                    ? "var(--neon)"
                    : feedback.type === "loading"
                      ? "var(--neon3)"
                      : "#ff3a3a"
                }`,
              }}
            >
              {feedback.msg}
            </div>
          )}

          {/* Hint toggle — only show if hint exists */}
          {challenge.hint && (
            <>
              <button
                onClick={() => setShowHint((h) => !h)}
                className="font-mono text-[10px] tracking-[1px] transition-colors duration-150"
                style={{ color: showHint ? "var(--neon)" : "var(--neon2)" }}
              >
                &gt; {showHint ? "HIDE HINT" : "REQUEST HINT"}
              </button>
              {showHint && (
                <div
                  className="font-mono text-xs mt-2 px-3 py-2 rounded-sm"
                  style={{
                    color: "var(--muted)",
                    background: "rgba(124,58,237,0.06)",
                    borderLeft: "2px solid rgba(124,58,237,0.4)",
                  }}
                >
                  {challenge.hint}
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
