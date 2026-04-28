import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Landing from './pages/Landing.jsx'
import Challenges from './pages/Challenges.jsx'
import { useCTFScore } from './hooks/useCTF.js'

function NavbarWrapper({ score }) {
  const { pathname } = useLocation()
  if (pathname === '/') return null
  return <Navbar score={score} />
}

export default function App() {
  const { solved, score, solvedCount, markSolved } = useCTFScore()

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="grid-bg" />
      <NavbarWrapper score={score} />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/challenges"
            element={
              <Challenges
                solved={solved}
                onSolve={markSolved}
                score={score}
                solvedCount={solvedCount}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
