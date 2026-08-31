import React from 'react';
import { Language } from '../types';

interface Props {
  key?: React.Key;
  name: string;
  hindiName: string;
  marathiName: string;
  icon: string;
  avgDailyRate: number;
  availableCount: number;
  language: Language;
  isSelected?: boolean;
  onClick: () => void;
}

export const CategoryCard = ({
  name,
  hindiName,
  marathiName,
  icon,
  avgDailyRate,
  availableCount,
  language,
  isSelected,
  onClick,
}: Props) => {
  const getLocalizedName = () => {
    if (language === 'hi') return hindiName;
    if (language === 'mr') return marathiName;
    return name;
  };

  return (
    <button
      onClick={onClick}
      className={`p-3 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between cursor-pointer group ${
        isSelected
          ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md ring-2 ring-amber-500/30'
          : 'bg-white hover:bg-amber-50/50 border-slate-200 hover:border-amber-300 shadow-xs'
      }`}
    >
      <div className="flex items-center justify-between w-full">
        <span className="text-2xl group-hover:scale-110 transition-transform">
          {icon}
        </span>
        <span
          className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
            isSelected
              ? 'bg-slate-950 text-amber-300'
              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
          }`}
        >
          {availableCount} standing
        </span>
      </div>

      <div className="mt-2.5">
        <h4 className="font-bold text-xs sm:text-sm line-clamp-1">
          {getLocalizedName()}
        </h4>
        <p
          className={`text-[10px] sm:text-xs mt-0.5 font-medium ${
            isSelected ? 'text-slate-950 font-bold' : 'text-slate-500'
          }`}
        >
          Avg: ₹{avgDailyRate}/day
        </p>
      </div>
    </button>
  );
};
