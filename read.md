# 🔨 Remix Digital Labour Chowk (डिजिटल लेबर चौक)
> **Digitizing the Local Daily-Wage Labour Market at Dhamanker Naka, Bhiwandi (Thane District, Maharashtra)**

---

## 📌 Project Overview
**Remix Digital Labour Chowk** is a multilingual digital bridge connecting local contractors, builders, home-owners, and daily-wage construction artisans (masons, helpers, electricians, plumbers, painters, carpenters, tile mistris, welders) who traditionally congregate physically at **Dhamanker Naka** in Bhiwandi.

It offers transparent market rates, real-time morning chowk worker availability, AI-powered construction cost & crew estimation (via Gemini 3.7 Flash), multilingual voice search, Aadhaar verification badges, digital wage slips & receipts, and worker safety helplines.

---

## 🔄 Complete User & Architecture Flows

### 1. Hirer / Contractor Flow
```
[ Open App ]
     │
     ├──► Browse Categories (Mason, Painter, Electrician, Plumber, etc.)
     │         │
     │         ▼
     │    Filter by Locality (Dhamanker Naka, Narpoli, Anjurphata, Temghar, etc.)
     │         │
     │         ▼
     │    View Worker Profile (Rating, Experience, Aadhaar Badge, Daily Wage)
     │         │
     │         ▼
     │    Hire Worker / Book Crew (Set date, shift hours, site address, wage offer)
     │
     ├──► AI Cost Estimator: Input room/sq.ft ➔ Get team size, materials & budget
     │
     └──► My Requests: Track job ➔ Call worker ➔ Mark Completed ➔ Generate Wage Receipt
```

### 2. Daily Wage Worker Flow
```
[ Open Worker Hub ]
     │
     ├──► Toggle "Chowk Attendance Beacon" (Marks as LIVE at Dhamanker Naka)
     │
     ├──► Register / Update Profile (Set trade, daily wage, skills, Aadhaar status)
     │
     ├──► Receive contractor calls and job requests
     │
     └──► Access Safety & Helpline Support (e-Shram card assistance & legal advice)
```

### 3. Gemini AI Estimation Flow (Server-Side)
```
Client Request (Job description, sq.ft, locality)
       │
       ▼
Express API (/api/ai/estimate)
       │
       ├─► Check `GEMINI_API_KEY` (process.env.GEMINI_API_KEY)
       │         │
       │         ├─► [Key Found]: Call Gemini 3.7 Flash Model with Structured JSON Output
       │         │
       │         └─► [Fallback]: Local Bhiwandi civil engineering labor benchmark
       │
       ▼
Structured Response (Team breakdown, material checklist, total cost, hiring tips)
```

---

## 🌟 Key Features
- **Morning Stand Real-Time Live Status**: Live beacon tracking workers currently waiting at the physical chowk stand under Dhamanker Flyover.
- **Multilingual Support**: Hindi, Marathi, English, and Gujarati.
- **Gemini AI Labour & Cost Estimator**: Calculates optimal crew size, material estimates, and cost forecast.
- **Voice & Natural Language Search**: Spoken query parsing in local dialects.
- **Dhamanker Naka Mandi Rate Card**: Daily wage benchmarks for 10+ trade categories.
- **Digital Wage Slips & Receipts**: Downloadable and printable receipts with unique IDs.
- **Safety & e-Shram Helplines**: Quick access to 24/7 worker safety numbers.

---

## 🛠️ Tech Stack & Local Commands
- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Motion
- **Backend**: Express.js, Vite Server Middleware, `@google/genai`
- **Run Locally**:
  ```bash
  npm install
  npm run dev
  ```
- **Build**:
  ```bash
  npm run build
  npm start
  ```

