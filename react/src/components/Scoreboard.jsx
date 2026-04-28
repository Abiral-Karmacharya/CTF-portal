import React, { useEffect, useState } from 'react'
import { fetchScoreboard } from '../data/api.js'

const RANK_COLORS = { 1: '#ffd700', 2: '#c0c0c0', 3: '#cd7f32' }

function RankIcon({ rank }) {
  const color = RANK_COLORS[rank]
  if (!color) return <span style={{ color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>#{rank}</span>
  return <span style={{ color, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>#{rank}</span>
}

export default function Scoreboard({ liveScore }) {
  const [data, setData]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchScoreboard()
      .then(rows => {
        if (cancelled) return
        // Inject our live score
        const updated = rows.map(r =>
          r.isUs && liveScore > 0 ? { ...r, points: liveScore } : r
        )
        updated.sort((a, b) => b.points - a.points)
        updated.forEach((r, i) => { r.rank = i + 1 })
        setData(updated)
        setLoading(false)
      })
      .catch(err => {
        if (!cancelled) { setError(err.message); setLoading(false) }
      })
    return () => { cancelled = true }
  }, [liveScore])

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-6 stagger-1">
        <h2 className="font-display text-2xl font-bold tracking-[3px]" style={{ color: '#fff' }}>
          <span style={{ color: 'var(--neon)' }}>&gt;</span> SCOREBOARD
        </h2>
        <p className="font-mono text-xs mt-1" style={{ color: 'var(--muted)' }}>
          // live rankings — {data.length} teams registered — updates on solve
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-16 font-mono" style={{ color: 'var(--muted)' }}>
          <div
            className="inline-block w-5 h-5 rounded-full border-2 animate-spin mb-4"
            style={{ borderColor: 'rgba(0,212,255,0.2)', borderTopColor: 'var(--neon3)' }}
          />
          <br />Loading scoreboard...
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div
          className="font-mono text-sm px-4 py-3 rounded-sm border-l-2"
          style={{ color: '#ff3a3a', background: 'rgba(255,58,58,0.06)', borderColor: '#ff3a3a' }}
        >
          [-] Failed to load scoreboard: {error}
        </div>
      )}

      {/* Table */}
      {!loading && !error && (
        <div
          className="clip-cyber overflow-hidden stagger-2"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ background: 'var(--bg3)', borderBottom: '1px solid var(--border)' }}>
                {['RANK', 'TEAM', 'POINTS', 'SOLVED', 'STATUS'].map(h => (
                  <th
                    key={h}
                    className="font-mono text-left text-[10px] tracking-[2px] px-5 py-3 uppercase"
                    style={{ color: 'var(--muted)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr
                  key={row.team}
                  style={{
                    borderBottom: idx < data.length - 1 ? '1px solid rgba(26,42,58,0.5)' : 'none',
                    background: row.isUs ? 'rgba(0,255,136,0.03)' : 'transparent',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => { if (!row.isUs) e.currentTarget.style.background = 'rgba(0,255,136,0.015)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = row.isUs ? 'rgba(0,255,136,0.03)' : 'transparent' }}
                >
                  <td className="px-5 py-3.5">
                    <RankIcon rank={row.rank} />
                  </td>
                  <td className="px-5 py-3.5 font-semibold">
                    {row.isUs ? (
                      <span className="font-display text-sm tracking-[2px]" style={{ color: 'var(--neon)' }}>
                        {row.team} <span className="text-[10px] tracking-[1px]" style={{ color: 'var(--neon2)' }}>◄ YOU</span>
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text)' }}>{row.team}</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 font-mono" style={{ color: 'var(--neon2)' }}>
                    {row.points}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-sm" style={{ color: 'var(--muted)' }}>
                    {row.solved}/5
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[11px] tracking-[1px]">
                    {row.status === 'online'
                      ? <span style={{ color: 'var(--neon)' }}>● ONLINE</span>
                      : <span style={{ color: 'var(--muted)' }}>○ OFFLINE</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="font-mono text-[10px] mt-4 stagger-3" style={{ color: 'var(--border)' }}>
        // Endpoint: GET /scoreboard — set USE_MOCK=false in api.js to use live backend
      </p>
    </div>
  )
}
