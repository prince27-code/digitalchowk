import { Home, Users, TrendingUp, ClipboardList, UserCheck } from 'lucide-react';
import { View, Language, UserRole } from '../types';
import { translations } from '../utils/translations';

interface Props {
  activeView: View;
  onNavigate: (view: View) => void;
  language: Language;
  userRole: UserRole;
  activeRequestsCount: number;
}

export const BottomNav = ({
  activeView,
  onNavigate,
  language,
  userRole,
  activeRequestsCount,
}: Props) => {
  const t = translations[language];

  const items = [
    { id: 'home' as View, icon: Home, label: t.nav_home },
    { id: 'browse' as View, icon: Users, label: t.nav_find },
    { id: 'rates' as View, icon: TrendingUp, label: t.nav_rates },
    {
      id: 'requests' as View,
      icon: ClipboardList,
      label: t.nav_requests,
      badge: activeRequestsCount > 0 ? activeRequestsCount : undefined,
    },
    {
      id: 'profile' as View,
      icon: UserCheck,
      label: userRole === 'worker' ? 'My Profile' : t.nav_profile,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 safe-area-bottom shadow-lg">
      <div className="max-w-md sm:max-w-lg mx-auto flex items-center justify-around px-2 py-1.5">
        {items.map((item) => {
          const isActive = activeView === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-150 min-w-[58px] ${
                isActive
                  ? 'text-amber-700 font-bold bg-amber-50/80 scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] font-black h-4 w-4 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight line-clamp-1">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
