import { useState } from 'react';
import { X, Sparkles, Calculator, Users, Clock, AlertTriangle, Lightbulb, CheckCircle2, RefreshCw } from 'lucide-react';
import { EstimateItem, Language } from '../types';
import { translations } from '../utils/translations';
import { localities } from '../data';

interface Props {
  language: Language;
  onClose: () => void;
  onAutoFillRequirement?: (trade: string, count: number, wage: number) => void;
}

export const AIEstimatorModal = ({ language, onClose, onAutoFillRequirement }: Props) => {
  const t = translations[language];

  const [jobDescription, setJobDescription] = useState('Plastering & Brickwork for 2 rooms');
  const [propertyType, setPropertyType] = useState('Residential House/Flat');
  const [areaSqFt, setAreaSqFt] = useState('450');
  const [locality, setLocality] = useState('Dhamanker Naka Main Stand');
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState<EstimateItem | null>(null);
  const [error, setError] = useState<string | null>(null);

  const samplePresets = [
    { title: '2 Rooms Plastering', desc: 'Plastering & Brickwork for 2 rooms (450 sqft)', type: 'Residential Flat', area: '450' },
    { title: '1BHK Concealed Wiring', desc: 'Complete 1BHK concealed electrical wiring and switchboards', type: 'Residential Flat', area: '550' },
    { title: 'Bathroom Plumbing', desc: 'Bathroom renovation, CPVC piping, commode & diverter fitting', type: 'Residential Flat', area: '80' },
    { title: 'Flat Full Painting', desc: 'Full interior wall putty scraping & 2 coats tractor emulsion', type: 'Residential House/Flat', area: '700' },
    { title: 'Godown Tiling', desc: 'Warehouse vitrified tile laying with leveling', type: 'Commercial Godown', area: '1200' },
  ];

  const handleEstimate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/ai/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobDescription,
          propertyType,
          areaSqFt,
          locality,
        }),
      });

      const data = await response.json();
      if (data && data.estimate) {
        setEstimate(data.estimate);
      } else {
        throw new Error('Failed to generate estimate');
      }
    } catch (err: any) {
      console.error('Estimate error:', err);
      setError('Unable to fetch AI estimate. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-100 my-6 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-md">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black tracking-tight">
                {t.ai_estimator}
              </h2>
              <p className="text-xs text-amber-200">
                Powered by Gemini & Dhamanker Naka Mandi Rates
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Preset Quick Chips */}
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
              Quick Presets / तुरंत अनुमान चुनें:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {samplePresets.map((p) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => {
                    setJobDescription(p.desc);
                    setPropertyType(p.type);
                    setAreaSqFt(p.area);
                  }}
                  className="text-xs bg-slate-100 hover:bg-amber-100 hover:text-amber-900 text-slate-700 font-medium px-2.5 py-1 rounded-lg transition-colors border border-slate-200"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          {/* Form Inputs */}
          <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Describe Work Needed / काम का विवरण
              </label>
              <textarea
                rows={2}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="e.g. 2 bedrooms wall plastering and cement leveling..."
                className="w-full p-2.5 bg-white rounded-xl border border-slate-200 text-xs text-slate-900 resize-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Area (sq.ft)
                </label>
                <input
                  type="number"
                  value={areaSqFt}
                  onChange={(e) => setAreaSqFt(e.target.value)}
                  className="w-full p-2 bg-white rounded-xl border border-slate-200 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Property Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full p-2 bg-white rounded-xl border border-slate-200 text-xs font-semibold"
                >
                  <option value="Residential House/Flat">Residential Flat</option>
                  <option value="Commercial Godown">Warehouse / Godown</option>
                  <option value="Shop / Retail">Shop / Retail</option>
                  <option value="Boundary Wall / Plot">Open Plot / Wall</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Locality
                </label>
                <select
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full p-2 bg-white rounded-xl border border-slate-200 text-xs font-semibold"
                >
                  {localities.filter(l => l !== 'All Localities').map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleEstimate}
              disabled={loading || !jobDescription.trim()}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  <span>Calculating Mandi Rates & Labor Breakdown...</span>
                </>
              ) : (
                <>
                  <Calculator size={16} />
                  <span>Generate Detailed Estimate (Gemini AI)</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
              {error}
            </div>
          )}

          {/* Estimate Results View */}
          {estimate && (
            <div className="space-y-4 pt-2 animate-in fade-in duration-200">
              {/* Summary Card */}
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl">
                <p className="text-xs font-bold text-amber-950">
                  {estimate.summary}
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs font-semibold text-slate-700">
                  <span className="flex items-center gap-1">
                    <Clock size={13} className="text-amber-700" />
                    Est. Duration: {estimate.estimatedDurationDays} day(s)
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={13} className="text-amber-700" />
                    Total Workers: {estimate.requiredWorkers.reduce((a, b) => a + b.count, 0)}
                  </span>
                </div>
              </div>

              {/* Required Workers Breakdown */}
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Labour Team Requirement</span>
                  <span className="text-amber-800 font-black">
                    Labour Total: ₹{estimate.estimatedLabourCostTotal}
                  </span>
                </h3>
                <div className="space-y-2">
                  {estimate.requiredWorkers.map((w, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="font-black text-slate-900">
                          {w.count}x {w.trade} ({w.totalDays} days)
                        </p>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          {w.roleDescription}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-bold text-slate-900">
                          ₹{w.dailyRatePerWorker}/day
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Subtotal: ₹{w.count * w.dailyRatePerWorker * w.totalDays}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Material Estimate Table */}
              {estimate.materialsNeeded && estimate.materialsNeeded.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Approx. Materials Needed</span>
                    <span className="text-slate-700 font-bold">
                      Mat. Total: ₹{estimate.estimatedMaterialCostTotal}
                    </span>
                  </h3>
                  <div className="bg-slate-50 rounded-xl border border-slate-200 p-2.5 space-y-1.5 text-xs">
                    {estimate.materialsNeeded.map((mat, i) => (
                      <div key={i} className="flex justify-between items-center text-slate-700">
                        <span>• {mat.name} ({mat.approxQuantity})</span>
                        <span className="font-semibold text-slate-900">₹{mat.approxCost}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Grand Total Highlight */}
              <div className="p-4 bg-slate-950 text-white rounded-2xl flex items-center justify-between shadow-md">
                <div>
                  <p className="text-xs text-amber-400 font-bold">Total Estimated Project Budget</p>
                  <p className="text-[10px] text-slate-400">Labour + Standard Raw Material</p>
                </div>
                <p className="text-2xl font-black text-amber-300">
                  ₹{estimate.grandTotal}
                </p>
              </div>

              {/* Chowk Hiring Tips & Morning Stand Timings */}
              <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl text-xs space-y-1">
                <p className="font-bold text-blue-900 flex items-center gap-1">
                  <Lightbulb size={13} className="text-blue-700" />
                  Recommended Morning Chowk Pickup Time:
                </p>
                <p className="text-blue-950 font-semibold">{estimate.recommendedArrivalTimeToHire}</p>
                {estimate.chowkHiringTips && estimate.chowkHiringTips.length > 0 && (
                  <ul className="list-disc list-inside text-[11px] text-blue-800 space-y-0.5 mt-1">
                    {estimate.chowkHiringTips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
