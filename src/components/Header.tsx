import { useState } from 'react';
import { MapPin, Globe, Shield, PhoneCall, Radio, UserCheck, Briefcase } from 'lucide-react';
import { Language, UserRole } from '../types';
import { translations } from '../utils/translations';

interface Props {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  userRole: UserRole;
  onRoleToggle: (role: UserRole) => void;
  onOpenHelpline: () => void;
  onOpenPostJob: () => void;
}

export const Header = ({
  language,
  onLanguageChange,
  userRole,
  onRoleToggle,
  onOpenHelpline,
  onOpenPostJob,
}: Props) => {
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const t = translations[language];

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिंदी' },
    { code: 'mr', label: 'Marathi', native: 'मराठी' },
    { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      {/* Top Banner: Location and Live Chowk status */}
      <div className="bg-amber-500 text-slate-900 px-4 py-1.5 flex items-center justify-between text-xs font-medium">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-700"></span>
          </span>
          <span className="font-bold flex items-center gap-1">
            <Radio size={13} className="text-red-800" />
            {t.chowk_rush}
          </span>
        </div>
        <button
          onClick={onOpenHelpline}
          className="flex items-center gap-1 bg-slate-900 text-amber-300 px-2 py-0.5 rounded-md text-[11px] font-semibold hover:bg-slate-800 transition-colors"
        >
          <Shield size={12} />
          <span>Helpline</span>
        </button>
      </div>

      {/* Main Header Container */}
      <div className="max-w-5xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          {/* Logo & Subtitle */}
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-500 text-white flex items-center justify-center font-black text-xl shadow-xs border border-amber-600">
              LC
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                  {t.app_title}
                </h1>
                <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                  Dhamanker Naka
                </span>
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <MapPin size={12} className="text-amber-600 shrink-0" />
                <span>Bhiwandi, Thane</span>
              </p>
            </div>
          </div>

          {/* Right Action Controls: Mode Switcher + Language Selector */}
          <div className="flex items-center gap-2">
            {/* Role Switcher Pill */}
            <button
              onClick={() => onRoleToggle(userRole === 'hirer' ? 'worker' : 'hirer')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                userRole === 'hirer'
                  ? 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
              }`}
              title="Switch between Employer and Worker mode"
            >
              {userRole === 'hirer' ? (
                <>
                  <Briefcase size={13} className="text-blue-700" />
                  <span>{t.hirer_mode}</span>
                </>
              ) : (
                <>
                  <UserCheck size={13} className="text-emerald-700" />
                  <span>{t.worker_mode}</span>
                </>
              )}
            </button>

            {/* Post Job button for hirer */}
            {userRole === 'hirer' && (
              <button
                onClick={onOpenPostJob}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 transition-all shadow-xs"
              >
                <span>+</span>
                <span className="hidden xs:inline">Post Job</span>
              </button>
            )}

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-800 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 transition-colors"
                aria-label="Select Language"
              >
                <Globe size={13} className="text-slate-600" />
                <span className="uppercase">{language}</span>
              </button>

              {showLangDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowLangDropdown(false)}
                  />
                  <div className="absolute right-0 mt-1.5 w-36 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Language / भाषा
                    </div>
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          onLanguageChange(lang.code);
                          setShowLangDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-slate-50 transition-colors ${
                          language === lang.code
                            ? 'font-bold text-amber-700 bg-amber-50'
                            : 'text-slate-700'
                        }`}
                      >
                        <span>{lang.native}</span>
                        <span className="text-[10px] text-slate-400">
                          {lang.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
