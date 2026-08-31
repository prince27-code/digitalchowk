import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Coffee, Check, ShieldCheck, AlertCircle } from 'lucide-react';
import { Worker, BookingRequest, Language } from '../types';
import { translations } from '../utils/translations';
import { localities } from '../data';

interface Props {
  worker?: Worker | null;
  language: Language;
  onClose: () => void;
  onSubmitBooking: (booking: BookingRequest) => void;
}

export const HireModal = ({ worker, language, onClose, onSubmitBooking }: Props) => {
  const t = translations[language];

  const [trade, setTrade] = useState(worker ? worker.profession : 'Mason');
  const [workerCount, setWorkerCount] = useState(1);
  const [workDate, setWorkDate] = useState('Today (Immediate)');
  const [timing, setTiming] = useState('09:00 AM - 06:00 PM (Full Day 8 hrs)');
  const [siteAddress, setSiteAddress] = useState('');
  const [locality, setLocality] = useState(worker ? worker.location : 'Dhamanker Naka Main Stand');
  const [dailyWageOffer, setDailyWageOffer] = useState(worker ? worker.dailyRate : 950);
  const [totalDays, setTotalDays] = useState(1);
  const [providesChaiMeals, setProvidesChaiMeals] = useState(true);
  const [notes, setNotes] = useState('');
  const [employerName, setEmployerName] = useState('');
  const [employerPhone, setEmployerPhone] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteAddress.trim() || !employerPhone.trim()) {
      alert('Please fill in your site address and mobile number.');
      return;
    }

    const newBooking: BookingRequest = {
      id: `req-${Date.now().toString().slice(-4)}`,
      workerId: worker ? worker.id : undefined,
      workerName: worker ? worker.name : `Open Pool: ${workerCount} ${trade}(s)`,
      workerProfession: trade,
      workerPhone: worker ? worker.phone : undefined,
      workerAvatar: worker ? worker.avatar : undefined,
      trade,
      workerCount,
      workDate,
      timing,
      siteAddress,
      locality,
      dailyWageOffer: Number(dailyWageOffer),
      totalDays: Number(totalDays),
      providesChaiMeals,
      notes,
      status: 'accepted',
      createdAt: 'Just now',
      employerName: employerName.trim() || 'Contractor / Resident',
      employerPhone: employerPhone.trim(),
      totalWagePaid: Number(dailyWageOffer) * Number(totalDays) * Number(workerCount),
    };

    setIsSuccess(true);
    setTimeout(() => {
      onSubmitBooking(newBooking);
      onClose();
    }, 1400);
  };

  const totalCost = Number(dailyWageOffer) * Number(totalDays) * Number(workerCount);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 my-6 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center text-lg">
              {worker ? '✓' : '+'}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold">
                {worker ? `Hire ${worker.name}` : 'Request Labour at Chowk'}
              </h2>
              <p className="text-xs text-slate-400">
                Dhamanker Naka Instant Direct Booking
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <Check size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-900">
              Booking Confirmed! / बुकिंग सफल
            </h3>
            <p className="text-sm text-slate-600">
              Notification & call alert sent to {worker ? worker.name : 'Dhamanker Naka workers pool'}. Added to your active bookings.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
            {/* Worker Summary Banner if direct worker */}
            {worker && (
              <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-2xl border border-amber-200">
                <img
                  src={worker.avatar}
                  alt={worker.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 text-sm truncate">{worker.name}</p>
                  <p className="text-xs text-amber-900 font-medium">
                    {worker.profession} • Mandi Rate: ₹{worker.dailyRate}/day
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">{worker.standLocation}</p>
                </div>
              </div>
            )}

            {/* If open pool, allow selecting trade and count */}
            {!worker && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Trade Required / काम का प्रकार
                  </label>
                  <select
                    value={trade}
                    onChange={(e) => setTrade(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold"
                  >
                    <option value="Mason">Mason (राजमिस्त्री)</option>
                    <option value="Helper">Helper (मजदूर / बेलदार)</option>
                    <option value="Electrician">Electrician (इलेक्ट्रीशियन)</option>
                    <option value="Plumber">Plumber (प्लंबर)</option>
                    <option value="Painter">Painter (रंगारी)</option>
                    <option value="Tile Mistri">Tile Mistri (टाइल मिस्त्री)</option>
                    <option value="Carpenter">Carpenter (सुतार / बढ़ई)</option>
                    <option value="Hamal">Hamal / Loader (हमाल)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Workers Needed / संख्या
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={workerCount}
                    onChange={(e) => setWorkerCount(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>
            )}

            {/* Date & Shift */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Work Date / तारीख
                </label>
                <select
                  value={workDate}
                  onChange={(e) => setWorkDate(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold"
                >
                  <option value="Today (Immediate)">Today (Immediate Chowk Pickup)</option>
                  <option value="Tomorrow (Morning 7:00 AM)">Tomorrow (7:00 AM)</option>
                  <option value="This Weekend">This Weekend</option>
                  <option value="Custom Schedule">Custom Schedule</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Duration (Days) / कितने दिन
                </label>
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={totalDays}
                  onChange={(e) => setTotalDays(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
            </div>

            {/* Shift Timing */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Shift Timing / समय
              </label>
              <select
                value={timing}
                onChange={(e) => setTiming(e.target.value)}
                className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold"
              >
                <option value="09:00 AM - 06:00 PM (Full Day 8 hrs)">09:00 AM - 06:00 PM (Standard 8-hr Shift)</option>
                <option value="08:00 AM - 05:00 PM (Early Shift)">08:00 AM - 05:00 PM (Early Morning Shift)</option>
                <option value="01:00 PM - 06:00 PM (Half Day)">01:00 PM - 06:00 PM (Half Day)</option>
                <option value="08:00 PM - 04:00 AM (Night Shift)">08:00 PM - 04:00 AM (Night Shift - Godown / Road)</option>
              </select>
            </div>

            {/* Site Address in Bhiwandi */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Work Site Location in Bhiwandi / काम की जगह *
              </label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Sai Krupa Bldg, Near Patel Nagar, Dhamanker Naka"
                  value={siteAddress}
                  onChange={(e) => setSiteAddress(e.target.value)}
                  className="w-full pl-8 p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800"
                />
              </div>
            </div>

            {/* Daily Wage Offer & Perks */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Daily Wage Offered (₹/worker)
                </label>
                <input
                  type="number"
                  min="400"
                  step="50"
                  value={dailyWageOffer}
                  onChange={(e) => setDailyWageOffer(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Locality / Stand
                </label>
                <select
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold"
                >
                  {localities.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Chai / Nashta Perk checkbox */}
            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={providesChaiMeals}
                onChange={(e) => setProvidesChaiMeals(e.target.checked)}
                className="w-4 h-4 text-amber-600 rounded-sm focus:ring-amber-500"
              />
              <div className="text-xs">
                <p className="font-bold text-slate-800 flex items-center gap-1">
                  <Coffee size={13} className="text-amber-700" />
                  Morning & Afternoon Chai / Tea will be provided
                </p>
                <p className="text-[10px] text-slate-500">
                  Customary at Dhamanker Naka chowk (helps motivate workers)
                </p>
              </div>
            </label>

            {/* Employer Details */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Name / आपका नाम
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sunil Contractor"
                  value={employerName}
                  onChange={(e) => setEmployerName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mobile Number / फोन नंबर *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={employerPhone}
                  onChange={(e) => setEmployerPhone(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Special Instructions / काम की विशेष जानकारी
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Bring own trowel/measuring tape, 3rd floor without lift, etc."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs resize-none"
              />
            </div>

            {/* Estimated Total Calculation */}
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between">
              <div>
                <p className="text-xs text-amber-900 font-semibold">Total Estimated Wage</p>
                <p className="text-[10px] text-amber-700">
                  {workerCount} worker(s) × ₹{dailyWageOffer}/day × {totalDays} day(s)
                </p>
              </div>
              <p className="text-lg font-black text-amber-950">₹{totalCost}</p>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-2 py-3 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs transition-colors shadow-xs"
              >
                Confirm & Alert Worker(s)
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
