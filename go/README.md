# CTF Flag Submission Portal — Go Backend

## Quick Start

### 1. Prerequisites

- Go 1.21+ installed
- GCC (required for go-sqlite3 CGo compilation)
  - Windows: Install TDM-GCC or MinGW-w64
  - Linux: `sudo apt install gcc`
  - macOS: Xcode CLI tools

### 2. Before you compile — set your keys

Open `main.go` and change:

```go
const MASTER_KEY = "ch4ng3-th1s-b3f0r3-y0u-sh4r3-th3-b1n4ry!!"
```

Replace with a long random string. This key is **baked into the binary** and
is used to AES-256-GCM encrypt every flag stored in the database.

### 3. Build

```bash
go mod tidy
go build -o ctf-server .

# Windows
go build -o ctf-server.exe .
```

### 4. Run

```bash
# Set an admin key via environment variable (recommended)
CTF_ADMIN_KEY="your-secret-admin-password" ./ctf-server

# Windows PowerShell
$env:CTF_ADMIN_KEY="your-secret-admin-password"; .\ctf-server.exe
```

The server starts on **http://localhost:8080**.
A `flags.db` SQLite file is auto-created in the same directory.

---

## API Reference

### Public Endpoints

| Method | Route             | Description                    |
| ------ | ----------------- | ------------------------------ |
| GET    | `/api/challenges` | List all challenges (no flags) |
| POST   | `/api/submit`     | Submit a flag                  |
| GET    | `/api/scoreboard` | Get team scores                |

#### POST /api/submit

```json
{
  "team": "TeamAlpha",
  "challenge_id": 1,
  "flag": "CTF{s0m3_fl4g_h3r3}"
}
```

Response:

```json
{ "correct": true, "message": "🎉 Correct flag!" }
```

---

### Admin Endpoints

All admin routes require header: `X-Admin-Key: your-secret-admin-password`

| Method | Route                      | Description                |
| ------ | -------------------------- | -------------------------- |
| POST   | `/api/admin/add-challenge` | Add a new challenge + flag |
| GET    | `/api/admin/flags`         | View all decrypted flags   |
| GET    | `/api/admin/submissions`   | View all submissions       |

#### POST /api/admin/add-challenge

```json
{
  "name": "My First Challenge",
  "category": "forensics",
  "points": 100,
  "flag": "CTF{3xAmpl3_fl4g}",
  "description": "Find the hidden flag in the image."
}
```

---

## Security Model

| What            | How                                                     |
| --------------- | ------------------------------------------------------- |
| Flags at rest   | AES-256-GCM encrypted in SQLite                         |
| Flag comparison | SHA-256 hash comparison (plaintext never stored)        |
| Admin access    | Secret key via HTTP header                              |
| Brute force     | 5 wrong attempts per team per challenge per 10 min      |
| Frontend safety | React receives zero flag data — only challenge metadata |

## React Integration (fetch example)

```javascript
// Get challenges
const res = await fetch("http://localhost:8080/api/challenges");
const challenges = await res.json();

// Submit a flag
const res = await fetch("http://localhost:8080/api/submit", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    team: "TeamAlpha",
    challenge_id: 1,
    flag: "CTF{...}",
  }),
});
const result = await res.json();
// result.correct === true/false

// Scoreboard
const scores = await fetch("http://localhost:8080/api/scoreboard").then((r) =>
  r.json(),
);
```

## Files on the USB

```
/
├── ctf-server          ← compiled Go binary (run this)
├── flags.db            ← auto-created SQLite database
├── main.go             ← source (optional, for reference)
└── README.md
```
