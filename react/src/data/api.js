const API_BASE = import.meta.env.VITE_API_BASE;

// ─── GET /api/challenges ──────────────────────────────────────────────────────
// Returns: [{ id, name, description, category, difficulty, hint }]
export async function fetchChallenges() {
  const res = await fetch(`${API_BASE}/api/challenges`);
  if (!res.ok) throw new Error(`Failed to fetch challenges: ${res.status}`);
  return res.json();
}

// ─── POST /api/submit ─────────────────────────────────────────────────────────
// Returns: { correct: boolean, message: string }
export async function submitFlag(challengeId, flag) {
  const res = await fetch(`${API_BASE}/api/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      challenge_id: challengeId, // Go expects snake_case
      flag: flag,
    }),
  });

  // 429 = rate limited — parse error message from body
  if (res.status === 429) {
    const data = await res.json();
    throw new Error(data.error || "Too many attempts. Wait 10 minutes.");
  }

  if (!res.ok) throw new Error(`Submit failed: ${res.status}`);
  return res.json();
}

// ─── GET /api/scoreboard ──────────────────────────────────────────────────────
// Returns: [{ challenge, difficulty, category, correct, submitted_at }]
// export async function fetchScoreboard() {
//   const res = await fetch(`${API_BASE}/api/scoreboard`);
//   if (!res.ok) throw new Error(`Failed to fetch scoreboard: ${res.status}`);
//   return res.json();
// }
