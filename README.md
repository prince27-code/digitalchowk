# 🔨 Remix Digital Labour Chowk (डिजिटल लेबर चौक)
> **Digitizing the Local Daily-Wage Labour Market at Dhamanker Naka, Bhiwandi (Thane District, Maharashtra)**

---

## 📌 Overview
**Remix Digital Labour Chowk** is a multilingual digital platform designed to bridge local contractors, builders, homeowners, and daily-wage construction artisans (masons, helpers, electricians, plumbers, painters, carpenters, tile mistris, and welders) who traditionally congregate physically at **Dhamanker Naka** in Bhiwandi.

It provides transparent market rates (Mandi Rate Card), real-time morning chowk worker availability, AI-powered construction cost & team estimation (powered by Gemini), voice search for low-literacy users, Aadhaar verification badges, digital wage receipts, and worker safety helplines (e-Shram / Emergency).

---

## 🌟 Key Features

1. **Morning Stand Real-Time Live Status**
   - Live beacon tracking workers currently waiting at the physical chowk stand under Dhamanker Flyover.
   - Quick one-click hire & direct call connect.

2. **Multilingual Interface**
   - Full support for **Hindi (हिंदी)**, **Marathi (मराठी)**, **English**, and **Gujarati (ગુજરાતી)**.
   - Visual icons, large touch targets, and audio prompts for low-literacy friendly usage.

3. **Gemini AI Labour & Cost Estimator**
   - Analyzes project scope, property type, and square footage.
   - Calculates optimal team composition (e.g. 2 Masons + 2 Helpers for 3 days), required materials (cement, sand, bricks/paint), safety precautions, and Dhamanker Naka arrival tips.
   - Server-side fallback calculations when offline.

4. **Natural Language & Voice Search**
   - Spoken Hindi/Marathi/English query parsing (e.g., *"कल के लिए 2 राजमिस्त्री चाहिए"* / *"Need 1 electrician at Narpoli"*).
   - Auto-filters trades, urgency, locality, and budget.

5. **Dhamanker Naka Mandi Rate Card**
   - Prevailing market benchmarks for 10+ trade categories (Daily wages, overtime per hour, half-day rates).
   - Market customs & shift timings (8-hour standard workday, lunch & chai customary norms).

6. **Job Booking, Status Management & Digital Wage Receipts**
   - Direct hiring workflow for individual artisans or multi-worker teams.
   - Live booking state machine: `Pending` ➔ `Accepted` ➔ `In-Progress` ➔ `Completed` / `Cancelled`.
   - Generates formatted, printable/sharable **Digital Wage Slips & Receipts** with unique transaction IDs.

7. **Worker Hub & Attendance Beacon**
   - Switchable role between **Hirer / Contractor** and **Daily Wage Artisan**.
   - Worker profile self-registration (name, photo, daily rate, trade, skills, Aadhaar status).
   - "I am at Chowk" attendance toggle beacon.

8. **Worker Safety & Legal Helplines**
   - e-Shram portal integration guidelines.
   - 24x7 Government emergency contacts (112, 1098, Maharashtra Labour Commissionerate).

---

## 🔄 User & Architecture Flows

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

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Motion
- **Backend**: Express.js, TypeScript (`tsx`), Vite Server Middleware
- **AI / LLM**: `@google/genai` (Gemini 3.7 Flash)
- **Data Persistence**: Client `localStorage` + In-memory API data layers
- **Build / Packaging**: Vite 6, esbuild (CommonJS server bundle for production)

---

## 📂 Project Structure

```
├── .env.example            # Environment variables template
├── metadata.json           # Application identity & capabilities
├── package.json            # Scripts and dependencies
├── server.ts               # Express server & Gemini API endpoints
├── index.html              # HTML entry point with synchronized metadata
├── src/
│   ├── main.tsx            # React root mount
│   ├── App.tsx             # Main view router and state manager
│   ├── index.css           # Tailwind styling entry
│   ├── types.ts            # Data models & interfaces
│   ├── data.ts             # Initial workers, categories, and rate cards
│   ├── components/         # Modular UI Components
│   │   ├── Header.tsx                 # Language selector, role switch & quick actions
│   │   ├── BottomNav.tsx              # Bottom navigation bar
│   │   ├── WorkerCard.tsx             # Worker profile card
│   │   ├── CategoryCard.tsx           # Trade category selection card
│   │   ├── WorkerDetailModal.tsx      # Comprehensive artisan profile modal
│   │   ├── HireModal.tsx              # Job posting & worker hiring modal
│   │   ├── AIEstimatorModal.tsx       # AI construction estimator interface
│   │   ├── VoiceSearchModal.tsx       # Speech & natural language query interface
│   │   ├── MandiRatesView.tsx         # Dhamanker Naka daily wage benchmark card
│   │   ├── WageReceiptModal.tsx       # Printable wage receipt & payment slip
│   │   ├── SafetyHelplineModal.tsx    # Safety rules & government emergency numbers
│   │   └── WorkerRegistrationModal.tsx# Worker profile registration form
│   └── utils/
│       └── translations.ts # Hindi, Marathi, English, Gujarati dictionary
```

---

## 🚀 Getting Started & Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file based on `.env.example`:
```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
```

### 3. Start Development Server
```bash
npm run dev
```
The dev server starts on `http://0.0.0.0:3000`.

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 🔒 Security & Best Practices
- **Server-Side AI Proxy**: The `GEMINI_API_KEY` is strictly accessed in `server.ts` and never exposed to the client bundle.
- **Resilient Fallbacks**: If the AI key is unavailable or rate-limited, domain-specific civil calculation benchmarks ensure uninterrupted user experience.
- **Responsive Layout**: Designed mobile-first for on-site smartphone usage by contractors and workers.
