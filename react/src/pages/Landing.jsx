import React from "react";
import { useNavigate } from "react-router-dom";
import { useTypingEffect } from "../hooks/useCTF.js";

const TYPING_PHRASES = [
  "> sudo ./start_ctf.sh",
  "> Initializing exploit chain...",
  "> Loading challenge modules...",
  "> 5 targets acquired. Begin.",
  "> All systems compromised.",
];

const STATS = [
  { num: "5", label: "CHALLENGES" },
  { num: "1900", label: "TOTAL PTS" },
  { num: "4H", label: "TIME LIMIT" },
];

export default function Landing() {
  const navigate = useNavigate();
  const typedText = useTypingEffect(TYPING_PHRASES, 55);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-60px)] px-6 py-16 text-center relative overflow-hidden">
      {/* Purple ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(124,58,237,0.1) 0%, transparent 70%)",
        }}
      />

      {/* Tag line */}
      <div
        className="stagger-1 font-mono text-[10px] tracking-[5px] mb-6 uppercase"
        style={{ color: "var(--neon)" }}
      >
        // CAPTURE THE FLAG COMPETITION //
      </div>

      {/* Title */}
      <h1
        className="stagger-2 font-display font-black leading-none tracking-[6px] mb-3"
        style={{
          fontSize: "clamp(3.5rem, 10vw, 6.5rem)",
          color: "#fff",
          textShadow: "0 0 50px rgba(0,255,136,0.25)",
        }}
      >
        MAN<span style={{ color: "var(--neon)" }}>IAC</span>
      </h1>

      {/* Subtitle */}
      <div
        className="stagger-3 font-display text-sm tracking-[8px] uppercase mb-8"
        style={{ color: "var(--neon2)" }}
      >
        Security Challenge 2024
      </div>

      {/* Description */}
      <p
        className="stagger-4 max-w-lg text-base font-light leading-relaxed mb-8"
        style={{ color: "var(--muted)" }}
      >
        Five layers of digital warfare await. From{" "}
        <code
          className="font-mono text-[0.82em] px-1.5 py-0.5 rounded-sm"
          style={{ color: "var(--neon3)", background: "rgba(0,212,255,0.08)" }}
        >
          OSINT
        </code>{" "}
        to{" "}
        <code
          className="font-mono text-[0.82em] px-1.5 py-0.5 rounded-sm"
          style={{ color: "var(--neon3)", background: "rgba(0,212,255,0.08)" }}
        >
          binary exploitation
        </code>
        , each challenge pushes deeper into the machine. Only the most
        relentless minds will reach zero day.
      </p>

      {/* Typing effect */}
      <div
        className="stagger-4 font-mono text-sm mb-10 h-6"
        style={{ color: "var(--neon)" }}
      >
        {typedText}
        <span className="animate-blink">█</span>
      </div>

      {/* Stats */}
      <div className="stagger-5 flex flex-wrap justify-center gap-10 mb-12">
        {STATS.map(({ num, label }) => (
          <div key={label} className="text-center">
            <div
              className="font-display font-bold text-4xl leading-none mb-1"
              style={{ color: "var(--neon)" }}
            >
              {num}
            </div>
            <div
              className="font-mono text-[10px] tracking-[2px]"
              style={{ color: "var(--muted)" }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <button
        onClick={() => navigate("/challenges")}
        className="stagger-6 clip-cyber-btn font-display font-bold tracking-[3px] text-sm px-12 py-4 relative overflow-hidden transition-all duration-300 group"
        style={{
          border: "2px solid var(--neon)",
          color: "var(--neon)",
          background: "transparent",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "#000";
          e.currentTarget.style.background = "var(--neon)";
          e.currentTarget.style.boxShadow = "0 0 32px rgba(0,255,136,0.4)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "var(--neon)";
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        START CHALLENGES
      </button>

      {/* Bottom decorative line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--neon2), transparent)",
        }}
      />
    </div>
  );
}
