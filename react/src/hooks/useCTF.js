import { useState, useEffect } from 'react'

// ─── useTypingEffect ──────────────────────────────────────────────────────────
// Cycles through an array of phrases with a typewriter effect.
export function useTypingEffect(phrases, typingSpeed = 60, pauseMs = 1800) {
  const [text, setText] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!phrases.length) return
    const phrase = phrases[phraseIdx]
    const delay = deleting ? typingSpeed / 2 : typingSpeed

    const timer = setTimeout(() => {
      if (!deleting && charIdx < phrase.length) {
        setText(phrase.slice(0, charIdx + 1))
        setCharIdx(c => c + 1)
      } else if (!deleting && charIdx === phrase.length) {
        setTimeout(() => setDeleting(true), pauseMs)
      } else if (deleting && charIdx > 0) {
        setText(phrase.slice(0, charIdx - 1))
        setCharIdx(c => c - 1)
      } else {
        setDeleting(false)
        setPhraseIdx(i => (i + 1) % phrases.length)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIdx, deleting, phraseIdx, phrases, typingSpeed, pauseMs])

  return text
}

// ─── useCountdownTimer ────────────────────────────────────────────────────────
// Counts down from `durationSeconds`. startedMsAgo = ms elapsed since CTF start.
export function useCountdownTimer(durationSeconds, startedMsAgo = 0) {
  const getRemaining = () => {
    const elapsed = Math.floor((Date.now() - (Date.now() - startedMsAgo)) / 1000)
    return Math.max(0, durationSeconds - Math.floor(startedMsAgo / 1000))
  }

  const [remaining, setRemaining] = useState(() =>
    Math.max(0, durationSeconds - Math.floor(startedMsAgo / 1000))
  )

  useEffect(() => {
    if (remaining <= 0) return
    const id = setInterval(() => setRemaining(r => Math.max(0, r - 1)), 1000)
    return () => clearInterval(id)
  }, [remaining])

  const h = String(Math.floor(remaining / 3600)).padStart(2, '0')
  const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0')
  const s = String(remaining % 60).padStart(2, '0')

  return { remaining, display: `${h}:${m}:${s}`, isExpired: remaining === 0 }
}

// ─── useCTFScore ──────────────────────────────────────────────────────────────
// Manages solve state and score tracking.
export function useCTFScore() {
  const [solved, setSolved] = useState({})       // { challengeId: true }
  const [score, setScore] = useState(0)

  const markSolved = (id, points) => {
    if (solved[id]) return
    setSolved(s => ({ ...s, [id]: true }))
    setScore(s => s + points)
  }

  const solvedCount = Object.keys(solved).length

  return { solved, score, solvedCount, markSolved }
}
