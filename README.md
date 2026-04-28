# Welcome to the CTF

Hey! Here's everything you need to get started. You have arrived here so you have already ftk imaged or Limed the image. Now all you need to do is to set this site up. The site uses react js for frontend while using bin files compiled from go lang.

---

## How it works

1. If you don't have node js, please install node js.
2. Inside the react folder, are the frontend logic.
3. Inside the go folder, are the api logic.
4. Solve challenges, find flags, submit them.

---

## Starting the react server

Go to react folder.

```bash || pwsh
npm install
npm run dev
```

## Starting the api server

Go to go folder

**Linux / macOS**

```bash
./go/server.bin
```

**Windows**

```pwsh
.\react\ctf-server.exe
```

Then open your browser and go to the address your teammate hosting it tells you — something like `http://192.168.x.x:8080` or `localhost:8080`.

---

## Flag format

All flags look like this:

```
Maniac{s0m3th1ng_h3r3}
```

Copy it exactly, including the `Maniac{}` wrapper.

---

## Challenges

There are three difficulty levels:

- 🟢 **Easy** — good starting point
- 🟡 **Medium** — requires more digging
- 🔴 **Hard** — you'll need to think

Challenges unlock in order — solve one to open the next.

---

## Hints

Each challenge has a hint. Click **REQUEST HINT** on the card if you're stuck. Use them wisely.

---

## Rules

- One group, one session — have fun and don't spoil flags for others mid-solve
- No brute forcing — you get **5 wrong attempts** per challenge before a 10 minute cooldown
- Flags are case-sensitive

---

Good luck! 🚩
