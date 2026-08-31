import { X, Star, ShieldCheck, MapPin, Phone, MessageSquare, HardHat, Award, CheckCircle, Clock, Calendar, Check } from 'lucide-react';
import { Worker, Language } from '../types';
import { translations } from '../utils/translations';

interface Props {
  worker: Worker;
  language: Language;
  onClose: () => void;
  onBook: (worker: Worker) => void;
}

export const WorkerDetailModal = ({ worker, language, onClose, onBook }: Props) => {
  const t = translations[language];

  const handleCall = () => {
    window.location.href = `tel:${worker.phone}`;
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `नमस्ते ${worker.name}, मुझे धामणकर नाका लेबर चौक ऐप से आपका प्रोफाइल मिला। मैं आपको काम के लिए बुक करना चाहता हूँ।`
    );
    window.open(`https://wa.me/${worker.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header Bar with Close */}
        <div className="relative bg-gradient-to-r from-amber-500 to-amber-600 p-6 text-slate-950">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/10 hover:bg-black/20 text-slate-900 transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-4">
            <img
              src={worker.avatar}
              alt={worker.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-md bg-white shrink-0"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-xl font-black">{worker.name}</h2>
                {worker.isAadhaarVerified && (
                  <span className="text-blue-900" title="Aadhaar KYC Verified">
                    <ShieldCheck size={18} />
                  </span>
                )}
              </div>
              <p className="text-sm font-bold text-amber-950 mt-0.5">
                {worker.profession} • {worker.experience} {t.experience_yrs}
              </p>
              <div className="flex items-center gap-1 text-xs text-amber-950/80 mt-1">
                <MapPin size={13} />
                <span>{worker.standLocation}</span>
              </div>
            </div>
          </div>

          {/* Quick status pill */}
          <div className="mt-4 flex items-center justify-between bg-black/10 rounded-xl px-3 py-1.5 text-xs font-semibold">
            <span className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${worker.isAvailableToday ? 'bg-emerald-400' : 'bg-slate-400'}`} />
              {worker.isAvailableToday ? t.active_now : t.busy_today}
            </span>
            <span className="flex items-center gap-1 font-bold">
              <Star size={13} className="fill-amber-300 text-amber-300" />
              {worker.rating} / 5.0 ({worker.reviewCount} reviews)
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
          {/* Rate Card & Terms */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Dhamanker Naka Mandi Rate Card
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                <span className="text-[10px] font-semibold text-slate-500">Full Day (8 hrs)</span>
                <p className="text-base font-black text-slate-900">₹{worker.dailyRate}</p>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                <span className="text-[10px] font-semibold text-slate-500">Overtime</span>
                <p className="text-base font-black text-slate-900">₹{worker.overtimeRate}<span className="text-[10px] font-normal">/hr</span></p>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                <span className="text-[10px] font-semibold text-slate-500">Completed</span>
                <p className="text-base font-black text-slate-900">{worker.completedJobsCount}<span className="text-[10px] font-normal"> jobs</span></p>
              </div>
            </div>
          </div>

          {/* About / Bio */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1.5">
              Worker Profile / परिचय
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
              {worker.bio}
            </p>
          </div>

          {/* Skills & Expertise */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Skills & Trade Capabilities
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {worker.skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1"
                >
                  <Check size={12} className="text-amber-700" />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Verification & Trust Badges */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Trust & Verification Badges
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 p-2.5 bg-blue-50/70 border border-blue-100 rounded-xl">
                <ShieldCheck size={18} className="text-blue-600 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-blue-950">Aadhaar Verified</p>
                  <p className="text-[10px] text-blue-700">Identity check verified</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 bg-emerald-50/70 border border-emerald-100 rounded-xl">
                <HardHat size={18} className="text-emerald-600 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-emerald-950">Safety Kit Ready</p>
                  <p className="text-[10px] text-emerald-700">Boots, helmet & gloves</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 bg-purple-50/70 border border-purple-100 rounded-xl">
                <Award size={18} className="text-purple-600 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-purple-950">Skill Tested</p>
                  <p className="text-[10px] text-purple-700">Trade experience certified</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 bg-amber-50/70 border border-amber-100 rounded-xl">
                <CheckCircle size={18} className="text-amber-600 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-amber-950">Chowk Registered</p>
                  <p className="text-[10px] text-amber-700">Dhamanker Stand Member</p>
                </div>
              </div>
            </div>
          </div>

          {/* Languages Spoken */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1.5">
              Languages Spoken
            </h3>
            <div className="flex gap-2">
              {worker.languagesSpoken.map((lang) => (
                <span
                  key={lang}
                  className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-md font-medium"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Work Portfolio Photos (if any) */}
          {worker.portfolioImages && worker.portfolioImages.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                Work Portfolio / किए गए कामों की तस्वीरें
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {worker.portfolioImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Work Sample ${idx + 1}`}
                    className="w-full h-28 object-cover rounded-xl border border-slate-200"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center gap-2">
          <button
            onClick={handleWhatsApp}
            className="flex-1 py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
          >
            <MessageSquare size={16} />
            <span>WhatsApp</span>
          </button>

          <button
            onClick={handleCall}
            className="flex-1 py-3 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
          >
            <Phone size={16} />
            <span>Call {worker.phone}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onBook(worker);
            }}
            className="flex-1 py-3 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
          >
            <span>{t.book_worker}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
