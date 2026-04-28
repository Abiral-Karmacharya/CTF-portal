import React, { useEffect, useState } from 'react'
import ChallengeCard from '../components/ChallengeCard.jsx'
import { fetchChallenges } from '../data/api.js'

export default function Challenges({ solved, onSolve, score, solvedCount }) {
  const [challenges, setChallenges] = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)

  useEffect(() => {
    fetchChallenges()
      .then(data => { setChallenges(data); setLoading(false) })
      .catch(err  => { setError(err.message); setLoading(false) })
  }, [])

  const total    = challenges.length
  const progress = total > 0 ? (solvedCount / total) * 100 : 0

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Page header */}
      <div className="mb-5 stagger-1">
        <h2 className="font-display text-2xl font-bold tracking-[3px]" style={{ color: '#fff' }}>
          <span style={{ color: 'var(--neon)' }}>&gt;</span> CHALLENGE_MATRIX
        </h2>
        <p className="font-mono text-xs mt-1" style={{ color: 'var(--muted)' }}>
          // {solvedCount}/{total} solved — {score} pts accumulated — team: MANIAC
        </p>
      </div>

      {/* Progress bar */}
      <div
        className="mb-8 rounded-sm overflow-hidden stagger-2"
        style={{ background: 'var(--bg3)', border: '1px solid var(--border)', height: '6px' }}
      >
        <div
          className="h-full transition-all duration-700 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--neon2), var(--neon))',
            boxShadow: '0 0 10px rgba(0,255,136,0.5)',
          }}
        />
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-20 font-mono" style={{ color: 'var(--muted)' }}>
          <div
            className="inline-block w-5 h-5 rounded-full border-2 animate-spin mb-4"
            style={{ borderColor: 'rgba(0,212,255,0.2)', borderTopColor: 'var(--neon3)' }}
          />
          <br />Loading challenges...
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div
          className="font-mono text-sm px-4 py-3 rounded-sm border-l-2 mb-6"
          style={{ color: '#ff3a3a', background: 'rgba(255,58,58,0.06)', borderColor: '#ff3a3a' }}
        >
          [-] Failed to load challenges: {error}
        </div>
      )}

      {/* Challenge grid */}
      {!loading && !error && (
        <div className="grid gap-6 stagger-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
          {challenges.map((ch, idx) => (
            <ChallengeCard
              key={ch.id}
              challenge={ch}
              solved={!!solved[ch.id]}
              unlocked={idx === 0 || !!solved[challenges[idx - 1]?.id]}
              onSolve={onSolve}
            />
          ))}
        </div>
      )}

      {/* All solved message */}
      {!loading && !error && solvedCount === total && total > 0 && (
        <div
          className="text-center mt-10 py-6 rounded-sm border font-display tracking-[4px] text-sm animate-glow"
          style={{ color: 'var(--neon)', borderColor: 'rgba(0,255,136,0.3)', background: 'rgba(0,255,136,0.04)' }}
        >
          ✓ ALL CHALLENGES SOLVED — MANIAC WINS
        </div>
      )}
    </div>
  )
}
