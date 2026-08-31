import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (err) {
      console.error('Failed to initialize GoogleGenAI client:', err);
    }
  }
  return aiClient;
}

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    chowk: 'Dhamanker Naka, Bhiwandi',
    timestamp: new Date().toISOString(),
    hasGeminiKey: !!process.env.GEMINI_API_KEY,
  });
});

// Dhamanker Naka live mandi rates endpoint
app.get('/api/rates', (_req: Request, res: Response) => {
  res.json({
    location: 'Dhamanker Naka, Bhiwandi (Thane District)',
    updatedDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    chowkStatus: {
      isMorningPeak: true,
      activeHours: '06:30 AM - 10:00 AM',
      estimatedWorkersAtStand: 65,
      weatherCondition: 'Clear & Favorable for Outdoor Construction',
    },
    rates: [
      { trade: 'Mason (राजमिस्त्री / गवंडी)', skilledLevel: 'Skilled', minRate: 850, maxRate: 1100, unit: 'per day (8 hrs)', overtime: '₹120/hr', halfDay: '₹500' },
      { trade: 'Helper / Beldar (मजदूर / मदतनीस)', skilledLevel: 'Unskilled', minRate: 550, maxRate: 700, unit: 'per day (8 hrs)', overtime: '₹80/hr', halfDay: '₹350' },
      { trade: 'Electrician (इलेक्ट्रीशियन)', skilledLevel: 'Skilled', minRate: 800, maxRate: 1200, unit: 'per day or point basis', overtime: '₹140/hr', halfDay: '₹500' },
      { trade: 'Plumber (प्लंबर)', skilledLevel: 'Skilled', minRate: 800, maxRate: 1150, unit: 'per day or job basis', overtime: '₹130/hr', halfDay: '₹500' },
      { trade: 'Painter (रंगारी / पेंटर)', skilledLevel: 'Semi-Skilled', minRate: 750, maxRate: 1000, unit: 'per day (8 hrs)', overtime: '₹110/hr', halfDay: '₹450' },
      { trade: 'Carpenter / Suthar (सुतार / बढ़ई)', skilledLevel: 'Skilled', minRate: 900, maxRate: 1300, unit: 'per day (8 hrs)', overtime: '₹150/hr', halfDay: '₹550' },
      { trade: 'Tile Mistri (टाइल मिस्त्री)', skilledLevel: 'Skilled', minRate: 950, maxRate: 1350, unit: 'per day or ₹18-25/sqft', overtime: '₹150/hr', halfDay: '₹600' },
      { trade: 'Welder / Fabricator (वेल्डर)', skilledLevel: 'Skilled', minRate: 850, maxRate: 1200, unit: 'per day (8 hrs)', overtime: '₹130/hr', halfDay: '₹500' },
      { trade: 'Hamal / Loader (हमाल / लोडर)', skilledLevel: 'Unskilled', minRate: 600, maxRate: 800, unit: 'per day or per truck', overtime: '₹90/hr', halfDay: '₹400' },
      { trade: 'Driver (चालक / ड्राइवर)', skilledLevel: 'Skilled', minRate: 750, maxRate: 1000, unit: 'per day (8-10 hrs)', overtime: '₹100/hr', halfDay: '₹450' },
    ],
    guidelines: [
      'Standard shift duration is 8 hours with 1 hour lunch break (1:00 PM to 2:00 PM).',
      'Morning chai (tea) & afternoon tea is customary in Dhamanker Naka market.',
      'Overtime must be paid after 6:00 PM.',
      'Always agree on tools/materials supply prior to work commencement.',
    ],
  });
});

// AI Labour & Cost Estimator Endpoint
app.post('/api/ai/estimate', async (req: Request, res: Response) => {
  const { jobDescription, propertyType, areaSqFt, locality } = req.body;

  const targetLocality = locality || 'Dhamanker Naka, Bhiwandi';
  const targetArea = areaSqFt ? `${areaSqFt} sq.ft` : 'Standard residential project';

  const ai = getGeminiClient();

  if (ai) {
    try {
      const prompt = `You are a civil construction, renovation and daily-wage labour estimator expert for Dhamanker Naka Labour Chowk, Bhiwandi (Thane district, Maharashtra, India).
Given the following job requirement:
- Job Description: "${jobDescription || 'Room renovation and brickwork'}"
- Property Type: "${propertyType || 'Residential Flat/House'}"
- Area / Scope: "${targetArea}"
- Locality: "${targetLocality}"

Analyze this requirement and return ONLY a valid JSON object with the following schema:
{
  "summary": "Brief 1-2 line summary in simple English and Hindi",
  "estimatedDurationDays": number,
  "requiredWorkers": [
    {
      "trade": "string (e.g., Mason, Helper, Electrician, Painter)",
      "count": number,
      "dailyRatePerWorker": number (in INR, based on prevailing Dhamanker Naka mandi rates e.g. 550-1200),
      "totalDays": number,
      "roleDescription": "string"
    }
  ],
  "estimatedLabourCostTotal": number,
  "estimatedMaterialCostTotal": number,
  "grandTotal": number,
  "materialsNeeded": [
    { "name": "string", "approxQuantity": "string", "approxCost": number }
  ],
  "safetyPrecautions": ["string", "string"],
  "chowkHiringTips": ["string", "string"],
  "recommendedArrivalTimeToHire": "string (e.g., 6:45 AM - 7:30 AM at Dhamanker Naka stand)"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const text = response.text || '';
      const parsed = JSON.parse(text);
      return res.json({ success: true, estimate: parsed, source: 'gemini' });
    } catch (err: any) {
      console.error('Gemini estimate failed, using smart fallback:', err);
    }
  }

  // Smart fallback estimate based on Bhiwandi / Dhamanker Naka labor rates
  const sqFt = parseFloat(areaSqFt) || 350;
  const isPainting = (jobDescription || '').toLowerCase().includes('paint');
  const isElectrical = (jobDescription || '').toLowerCase().includes('wire') || (jobDescription || '').toLowerCase().includes('electric');
  const isPlumbing = (jobDescription || '').toLowerCase().includes('plumb') || (jobDescription || '').toLowerCase().includes('pipe') || (jobDescription || '').toLowerCase().includes('leak');

  let requiredWorkers = [];
  let estimatedDays = Math.max(1, Math.ceil(sqFt / 250));
  let materials = [];

  if (isPainting) {
    requiredWorkers = [
      { trade: 'Painter (रंगारी)', count: 2, dailyRatePerWorker: 850, totalDays: estimatedDays, roleDescription: 'Surface scraping, putty coat & 2 coats emulsion' },
      { trade: 'Helper (मदतनीस)', count: 1, dailyRatePerWorker: 600, totalDays: estimatedDays, roleDescription: 'Masking, sanding, cleanup & paint mixing' },
    ];
    materials = [
      { name: 'Tractor Emulsion Paint (20L)', approxQuantity: '1 Drum', approxCost: 3200 },
      { name: 'Wall Putty (40kg bag)', approxQuantity: '2 Bags', approxCost: 1600 },
      { name: 'Primer & Sandpaper', approxQuantity: '1 Set', approxCost: 1100 },
    ];
  } else if (isElectrical) {
    requiredWorkers = [
      { trade: 'Electrician (इलेक्ट्रीशियन)', count: 1, dailyRatePerWorker: 950, totalDays: Math.max(1, Math.ceil(sqFt / 500)), roleDescription: 'Point wiring, MCB switchboard & fixture fitting' },
      { trade: 'Helper (मदतनीस)', count: 1, dailyRatePerWorker: 600, totalDays: Math.max(1, Math.ceil(sqFt / 500)), roleDescription: 'Chasing groove cutting & pipe routing' },
    ];
    materials = [
      { name: 'FR PVC Wires (1.5mm & 2.5mm coil)', approxQuantity: '2 Bundles', approxCost: 3500 },
      { name: 'Modular Switchboards & MCB', approxQuantity: '1 Set', approxCost: 2800 },
      { name: 'PVC Conduits & Junction Boxes', approxQuantity: '15 Pipes', approxCost: 1200 },
    ];
  } else if (isPlumbing) {
    requiredWorkers = [
      { trade: 'Plumber (प्लंबर)', count: 1, dailyRatePerWorker: 900, totalDays: 2, roleDescription: 'CPVC pipe installation, tap fittings & drainage slope' },
      { trade: 'Helper (मदतनीस)', count: 1, dailyRatePerWorker: 600, totalDays: 2, roleDescription: 'Trenching, floor breaking & material carrying' },
    ];
    materials = [
      { name: 'CPVC Pipes & Fittings', approxQuantity: '1 Set', approxCost: 2400 },
      { name: 'Taps, Angle Valves & Solvent', approxQuantity: '1 Set', approxCost: 1800 },
    ];
  } else {
    // General Masonry / Construction
    requiredWorkers = [
      { trade: 'Mason / Raj-Mistri (राजमिस्त्री)', count: 2, dailyRatePerWorker: 950, totalDays: estimatedDays, roleDescription: 'Brick alignment, cement plastering & leveling' },
      { trade: 'Helper / Beldar (मजदूर)', count: 2, dailyRatePerWorker: 600, totalDays: estimatedDays, roleDescription: 'Mortar mixing, brick transport & water curing' },
    ];
    materials = [
      { name: 'PPC Cement (UltraTech/ACC)', approxQuantity: `${Math.ceil(sqFt / 30)} Bags`, approxCost: Math.ceil(sqFt / 30) * 380 },
      { name: 'Crushed River Sand / M-Sand', approxQuantity: '1 Brass', approxCost: 4500 },
      { name: 'Red Clay Bricks', approxQuantity: '1000 Pcs', approxCost: 7500 },
    ];
  }

  const labourTotal = requiredWorkers.reduce((acc, w) => acc + (w.count * w.dailyRatePerWorker * w.totalDays), 0);
  const materialTotal = materials.reduce((acc, m) => acc + m.approxCost, 0);

  return res.json({
    success: true,
    source: 'local_benchmark',
    estimate: {
      summary: `Estimated for ${jobDescription || 'Standard Work'} in ${targetLocality}. Optimal team of ${requiredWorkers.reduce((a, b) => a + b.count, 0)} workers for ${estimatedDays} day(s).`,
      estimatedDurationDays: estimatedDays,
      requiredWorkers,
      estimatedLabourCostTotal: labourTotal,
      estimatedMaterialCostTotal: materialTotal,
      grandTotal: labourTotal + materialTotal,
      materialsNeeded: materials,
      safetyPrecautions: [
        'Ensure all workers wear safety shoes and grip gloves on site.',
        'Provide adequate clean drinking water and shaded rest area.',
        'Inspect scaffolding before work on heights exceeding 6 feet.',
      ],
      chowkHiringTips: [
        'Arrive at Dhamanker Naka Chowk between 6:45 AM and 7:45 AM for best worker availability.',
        'Confirm whether lunch/tea is provided to avoid mid-day rate disputes.',
        'Inspect tools (trowel, plumb bob, tester) before leaving the chowk.',
      ],
      recommendedArrivalTimeToHire: '06:45 AM - 07:30 AM at Dhamanker Naka main stand',
    },
  });
});

// AI Natural Language / Voice Query Matcher Endpoint
app.post('/api/ai/match-query', async (req: Request, res: Response) => {
  const { query, language } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  const ai = getGeminiClient();
  if (ai) {
    try {
      const prompt = `You are a voice-search and query parsing engine for Dhamanker Naka Labour Chowk in Bhiwandi (Maharashtra).
The user gave a search query: "${query}" (Language hint: ${language || 'Hindi/Marathi/English'}).

Parse the query and return ONLY a JSON object:
{
  "detectedLanguage": "string",
  "intendedTrade": "Mason | Electrician | Plumber | Painter | Carpenter | Driver | Cleaner | Helper | Tile Mistri | Welder | All",
  "workerCount": number (default 1),
  "urgency": "Immediate Today" | "Tomorrow" | "Future Date",
  "extractedLocality": "string (e.g. Dhamanker Naka, Narpoli, Anjurphata, Temghar, etc. or 'Any')",
  "maxBudgetPerDay": number or null,
  "friendlyResponse": "A friendly 1-sentence confirmation in the same language as input acknowledging what is being searched."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, result: parsed });
    } catch (err) {
      console.error('Gemini query parse error:', err);
    }
  }

  // Fallback keyword parser
  const lower = query.toLowerCase();
  let trade = 'All';
  if (lower.includes('mistri') || lower.includes('mason') || lower.includes('गवंडी') || lower.includes('राजमिस्त्री') || lower.includes('brick') || lower.includes('wall')) trade = 'Mason';
  else if (lower.includes('electric') || lower.includes('wire') || lower.includes('लाइट') || lower.includes('वीज')) trade = 'Electrician';
  else if (lower.includes('plumb') || lower.includes('नल') || lower.includes('pipe') || lower.includes('पाणी')) trade = 'Plumber';
  else if (lower.includes('paint') || lower.includes('रंग') || lower.includes('कलर')) trade = 'Painter';
  else if (lower.includes('carpenter') || lower.includes('सुतार') || lower.includes('बढ़ई') || lower.includes('wood')) trade = 'Carpenter';
  else if (lower.includes('helper') || lower.includes('मजदूर') || lower.includes('मदतनीस') || lower.includes('hamal')) trade = 'Helper';
  else if (lower.includes('tile') || lower.includes('टाइल') || lower.includes('टाइल्स')) trade = 'Tile Mistri';
  else if (lower.includes('driver') || lower.includes('चालक')) trade = 'Driver';

  res.json({
    success: true,
    result: {
      detectedLanguage: 'auto',
      intendedTrade: trade,
      workerCount: 1,
      urgency: lower.includes('urgent') || lower.includes('आज') || lower.includes('आता') || lower.includes('today') ? 'Immediate Today' : 'Tomorrow',
      extractedLocality: lower.includes('narpoli') ? 'Narpoli' : lower.includes('anjur') ? 'Anjurphata' : 'Dhamanker Naka',
      maxBudgetPerDay: null,
      friendlyResponse: `Showing verified workers for ${trade} near Dhamanker Naka.`,
    },
  });
});

// Vite middleware & Static File Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Digital Labour Chowk server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
