import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useCountdownTimer } from '../hooks/useCTF.js'

const CTF_DURATION   = 4 * 60 * 60   // 4 hours
const STARTED_MS_AGO = 45 * 60 * 1000 // started 45 min ago

export default function Navbar({ score }) {
  const navigate = useNavigate()
  const { display, isExpired } = useCountdownTimer(CTF_DURATION, STARTED_MS_AGO)

  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-6 h-[60px]"
      style={{
        background: 'rgba(8,11,15,0.92)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Brand */}
      <button
        onClick={() => navigate('/')}
        className="font-display font-black text-lg tracking-[3px] transition-all hover:tracking-[5px]"
        style={{ color: 'var(--neon)', textShadow: '0 0 20px rgba(0,255,136,0.5)' }}
      >
        <span style={{ color: 'var(--neon2)' }}>&gt;</span> MANIAC
        <span style={{ color: 'var(--neon2)' }}>_</span>CTF
      </button>

      <div className="flex items-center gap-3">
        {/* Timer */}
        <span
          className="font-mono text-sm tracking-[2px]"
          style={{ color: isExpired ? 'var(--red)' : 'var(--neon3)' }}
        >
          {isExpired ? 'TIME OVER' : display}
        </span>

        {/* Challenges link */}
        <NavLink to="/challenges">
          {({ isActive }) => (
            <button
              className="font-mono text-xs tracking-[1px] px-3 py-1.5 border transition-all duration-200 rounded-sm"
              style={{
                borderColor: isActive ? 'var(--neon)' : 'var(--border)',
                color:       isActive ? 'var(--neon)' : 'var(--muted)',
                background:  isActive ? 'rgba(0,255,136,0.05)' : 'transparent',
                boxShadow:   isActive ? '0 0 12px rgba(0,255,136,0.15)' : 'none',
              }}
            >
              CHALLENGES
            </button>
          )}
        </NavLink>

        {/* Score */}
        <div
          className="font-mono text-xs px-3 py-1 rounded-sm border"
          style={{
            color:       'var(--neon)',
            borderColor: 'rgba(0,255,136,0.2)',
            background:  'rgba(0,255,136,0.08)',
          }}
        >
          ◆ {score} pts
        </div>
      </div>
    </nav>
  )
}
