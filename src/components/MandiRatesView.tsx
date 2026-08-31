import { useState } from 'react';
import { TrendingUp, Clock, AlertCircle, Calculator, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';
import { mandiRates } from '../data';
import { Language } from '../types';
import { translations } from '../utils/translations';

interface Props {
  language: Language;
  onSelectTradeForSearch: (trade: string) => void;
  onOpenEstimator: () => void;
}

export const MandiRatesView = ({ language, onSelectTradeForSearch, onOpenEstimator }: Props) => {
  const t = translations[language];

  // Quick Wage Calculator State
  const [selectedTradeRate, setSelectedTradeRate] = useState<number>(950);
  const [calcWorkerCount, setCalcWorkerCount] = useState<number>(2);
  const [calcDays, setCalcDays] = useState<number>(3);
  const [calcOvertimeHours, setCalcOvertimeHours] = useState<number>(0);
  const [filterLevel, setFilterLevel] = useState<string>('All');

  const filteredRates = filterLevel === 'All'
    ? mandiRates
    : mandiRates.filter(r => r.skilledLevel === filterLevel);

  const calculatedWage = (calcWorkerCount * selectedTradeRate * calcDays) + (calcWorkerCount * calcOvertimeHours * 130);

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6 pb-24 animate-in fade-in duration-150">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl p-6 text-slate-950 shadow-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="bg-slate-950 text-amber-300 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
              Live Mandi Benchmark Rates
            </span>
            <h1 className="text-xl sm:text-2xl font-black mt-2">
              Dhamanker Naka Labour Rate Card
            </h1>
            <p className="text-xs sm:text-sm text-slate-900 font-medium mt-1">
              Standard daily wage benchmarks for Bhiwandi & Thane district (Updated Today).
            </p>
          </div>

          <button
            onClick={onOpenEstimator}
            className="bg-slate-950 hover:bg-slate-900 text-amber-300 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-xs transition-colors shrink-0"
          >
            <Calculator size={16} />
            <span>AI Full Project Estimator</span>
          </button>
        </div>
      </div>

      {/* Quick Calculator Widget */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs">
        <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
          <Calculator size={16} className="text-amber-600" />
          <span>Quick Daily Wage Estimator / तुरंत मजदूरी हिसाब</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Daily Rate (₹/day)
            </label>
            <input
              type="number"
              value={selectedTradeRate}
              onChange={(e) => setSelectedTradeRate(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Workers Count
            </label>
            <input
              type="number"
              min="1"
              value={calcWorkerCount}
              onChange={(e) => setCalcWorkerCount(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Days of Work
            </label>
            <input
              type="number"
              min="1"
              value={calcDays}
              onChange={(e) => setCalcDays(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Overtime (Hrs/worker)
            </label>
            <input
              type="number"
              min="0"
              value={calcOvertimeHours}
              onChange={(e) => setCalcOvertimeHours(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
            />
          </div>
        </div>

        <div className="mt-4 p-3.5 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-amber-900 font-semibold">Total Estimated Labour Payout</p>
            <p className="text-[10px] text-amber-700">
              {calcWorkerCount} worker(s) × ₹{selectedTradeRate}/day for {calcDays} day(s) + {calcOvertimeHours}h OT
            </p>
          </div>
          <p className="text-2xl font-black text-amber-950">₹{calculatedWage}</p>
        </div>
      </div>

      {/* Skill Level Filters */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {['All', 'Skilled', 'Semi-Skilled', 'Unskilled'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterLevel(lvl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                filterLevel === lvl
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500 font-medium">
          {filteredRates.length} Trades listed
        </span>
      </div>

      {/* Rate Card Table / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredRates.map((r, idx) => (
          <div
            key={idx}
            className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-amber-300 shadow-xs transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{r.trade}</h3>
                  <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md mt-1 ${
                    r.skilledLevel === 'Skilled'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : r.skilledLevel === 'Semi-Skilled'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}>
                    {r.skilledLevel}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-base font-black text-slate-900">
                    ₹{r.minRate} - ₹{r.maxRate}
                  </p>
                  <p className="text-[10px] text-slate-500">{r.unit}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
                <div>
                  <span className="text-slate-400 text-[10px] block">Overtime Rate:</span>
                  <span className="font-semibold text-slate-800">{r.overtime}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Half-day Rate:</span>
                  <span className="font-semibold text-slate-800">{r.halfDay}</span>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedTradeRate(r.minRate)}
                className="text-xs text-amber-700 font-bold hover:underline"
              >
                Use in Calculator
              </button>

              <button
                onClick={() => onSelectTradeForSearch(r.trade.split(' ')[0])}
                className="text-xs bg-slate-100 hover:bg-amber-100 text-slate-800 font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors"
              >
                <span>Find Workers</span>
                <ChevronRight size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Chowk Market Rules & Guidelines */}
      <div className="bg-slate-50 rounded-3xl p-5 border border-slate-200 space-y-3">
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <ShieldCheck size={16} className="text-amber-600" />
          <span>Dhamanker Naka Labour Market Customs & Regulations</span>
        </h3>
        <ul className="space-y-2 text-xs text-slate-700">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Shift Timing:</strong> Standard daily wage covers 8 hours (typically 9:00 AM to 6:00 PM) with 1-hour lunch recess.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Tea Custom:</strong> Morning 10:30 AM and afternoon 3:30 PM chai is customary across Bhiwandi sites.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Overtime:</strong> Any work beyond 6:00 PM must be compensated on hourly basis at ₹100-150/hr.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Tools & Safety:</strong> Ensure workers bring their primary hand tools (trowel, level, tester) or clarify if provided by contractor.</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
