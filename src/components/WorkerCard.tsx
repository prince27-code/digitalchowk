import React from 'react';
import { Phone, MessageSquare, Star, CheckCircle2, ShieldCheck, MapPin, HardHat } from 'lucide-react';
import { Worker, Language } from '../types';
import { translations } from '../utils/translations';

interface Props {
  key?: React.Key;
  worker: Worker;
  language: Language;
  onClick: (worker: Worker) => void;
  onBook: (worker: Worker) => void;
}

export const WorkerCard = ({ worker, language, onClick, onBook }: Props) => {
  const t = translations[language];

  const handleCall = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.location.href = `tel:${worker.phone}`;
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = encodeURIComponent(
      `नमस्ते ${worker.name}, मुझे धामणकर नाका लेबर चौक ऐप से आपका नंबर मिला। क्या आप काम के लिए उपलब्ध हैं?`
    );
    window.open(`https://wa.me/${worker.whatsapp}?text=${text}`, '_blank');
  };

  const handleHireClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onBook(worker);
  };

  return (
    <div
      onClick={() => onClick(worker)}
      className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md hover:border-amber-400 transition-all duration-200 cursor-pointer relative overflow-hidden group"
    >
      {/* Availability Strip */}
      <div
        className={`absolute top-0 right-0 left-0 h-1 ${
          worker.isAvailableToday ? 'bg-emerald-500' : 'bg-slate-300'
        }`}
      />

      <div className="flex items-start gap-3.5">
        {/* Avatar with rating badge */}
        <div className="relative shrink-0">
          <img
            src={worker.avatar}
            alt={worker.name}
            className="w-16 h-16 rounded-2xl object-cover border border-slate-100 bg-slate-100 shadow-xs"
          />
          {worker.isAvailableToday && (
            <span
              className="absolute -bottom-1 -right-1 bg-emerald-600 text-white p-0.5 rounded-full ring-2 ring-white"
              title="Standing at Chowk today"
            >
              <CheckCircle2 size={12} />
            </span>
          )}
        </div>

        {/* Worker Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base truncate">
                {worker.name}
              </h3>
              {worker.isAadhaarVerified && (
                <span
                  className="text-blue-600 inline-flex items-center"
                  title="Aadhaar & KYC Verified"
                >
                  <ShieldCheck size={14} />
                </span>
              )}
            </div>
            {/* Rating pill */}
            <div className="flex items-center gap-1 bg-amber-50 text-amber-900 px-2 py-0.5 rounded-md text-xs font-bold border border-amber-200">
              <Star size={11} className="fill-amber-500 text-amber-500" />
              <span>{worker.rating}</span>
              <span className="text-[10px] text-amber-700 font-normal">
                ({worker.reviewCount})
              </span>
            </div>
          </div>

          {/* Profession & Experience */}
          <div className="flex items-center gap-2 text-xs text-slate-600 mt-0.5">
            <span className="font-semibold text-amber-900 bg-amber-100/70 px-1.5 py-0.5 rounded-sm">
              {worker.profession}
            </span>
            <span>•</span>
            <span>{worker.experience} {t.experience_yrs}</span>
            <span>•</span>
            <span className="text-slate-500">{worker.completedJobsCount} jobs</span>
          </div>

          {/* Chowk Stand Location */}
          <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-1 truncate">
            <MapPin size={11} className="text-red-500 shrink-0" />
            <span className="truncate">{worker.standLocation}</span>
          </div>

          {/* Skills Badges (Top 3) */}
          <div className="flex flex-wrap gap-1 mt-2">
            {worker.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-md"
              >
                {skill}
              </span>
            ))}
            {worker.skills.length > 3 && (
              <span className="text-[10px] text-slate-400 font-medium self-center">
                +{worker.skills.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar: Wage Rate & Action Buttons */}
      <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-slate-500">{t.daily_rate}:</span>
            <span className="text-base font-black text-slate-900">
              ₹{worker.dailyRate}
            </span>
            <span className="text-[10px] text-slate-500">/day</span>
          </div>
          {worker.hasSafetyKit && (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-700">
              <HardHat size={10} />
              <span>Equipped with Safety Kit</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleWhatsApp}
            className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors border border-emerald-200"
            title="Chat on WhatsApp"
            aria-label="Chat on WhatsApp"
          >
            <MessageSquare size={16} />
          </button>

          <button
            onClick={handleCall}
            className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors border border-blue-200"
            title="Direct Call"
            aria-label="Call worker"
          >
            <Phone size={16} />
          </button>

          <button
            onClick={handleHireClick}
            className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-xs transition-colors"
          >
            {t.book_worker}
          </button>
        </div>
      </div>
    </div>
  );
};
