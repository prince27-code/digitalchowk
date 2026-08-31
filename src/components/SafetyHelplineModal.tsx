import { X, Phone, ShieldCheck, AlertTriangle, HardHat, FileText, HeartPulse, LifeBuoy } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../utils/translations';

interface Props {
  language: Language;
  onClose: () => void;
}

export const SafetyHelplineModal = ({ language, onClose }: Props) => {
  const t = translations[language];

  const emergencyContacts = [
    { title: 'Dhamanker Naka Chowk Helpdesk', number: '+91 2522 254100', desc: 'Chowk Workers Committee & Union Desk' },
    { title: 'Bhiwandi Labour Department', number: '1800 220 044', desc: 'Govt. Toll-free Labour Grievance helpline' },
    { title: 'Bhiwandi City Police Control', number: '112 / 100', desc: 'Emergency 24x7 Assistance' },
    { title: 'Ambulance / IGM Hospital Bhiwandi', number: '108', desc: 'Govt. Hospital Dhamanker Naka emergency' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 my-6 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-slate-950 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold">
              <LifeBuoy size={20} />
            </div>
            <div>
              <h2 className="text-base font-bold">Worker Safety & Chowk Helpline</h2>
              <p className="text-xs text-slate-400">Emergency support for Dhamanker Naka</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Emergency Helplines */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Phone size={14} className="text-red-600" />
              <span>Emergency Helpdesk Numbers</span>
            </h3>
            <div className="space-y-2">
              {emergencyContacts.map((contact, i) => (
                <div
                  key={i}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900">{contact.title}</p>
                    <p className="text-[11px] text-slate-500">{contact.desc}</p>
                  </div>
                  <a
                    href={`tel:${contact.number.replace(/\s+/g, '')}`}
                    className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shrink-0 transition-colors"
                  >
                    {contact.number}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Construction Site Safety Checklist */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1">
              <HardHat size={14} className="text-amber-600" />
              <span>Mandatory Site Safety Checklist (सुरक्षा नियम)</span>
            </h3>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-2 text-xs text-amber-950">
              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-700">1.</span>
                <span><strong>Personal Protective Equipment:</strong> Always wear safety boots and grip gloves when handling bricks, iron rebars, and wet cement.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-700">2.</span>
                <span><strong>Working at Heights:</strong> Inspect scaffolding and wear safety harness on 2nd floor and exterior wall plastering.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-700">3.</span>
                <span><strong>Hydration & Heat Protection:</strong> Ensure drinking water is readily available on site during afternoon hours.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-700">4.</span>
                <span><strong>Electrical Work:</strong> Always disconnect the main MCB power breaker before working with concealed wiring or panel boards.</span>
              </div>
            </div>
          </div>

          {/* Govt Schemes / e-Shram */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1">
              <ShieldCheck size={14} className="text-blue-600" />
              <span>Govt. Worker Welfare Schemes (सरकारी योजनाएं)</span>
            </h3>
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3.5 space-y-2 text-xs text-blue-950">
              <p>
                <strong>e-Shram Card Registration:</strong> Free registration for unorganized daily-wage workers providing ₹2 Lakh accidental insurance cover.
              </p>
              <p>
                <strong>Maharashtra BOCW Board:</strong> Building and Other Construction Workers Welfare Board scholarship and financial assistance for workers' families.
              </p>
            </div>
          </div>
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
