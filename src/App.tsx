/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  Search,
  Mic,
  Sparkles,
  SlidersHorizontal,
  Plus,
  MapPin,
  Clock,
  Radio,
  TrendingUp,
  ShieldCheck,
  Phone,
  MessageSquare,
  FileText,
  UserPlus,
  CheckCircle2,
  AlertCircle,
  HardHat,
  Star,
  Users,
  ChevronRight,
} from 'lucide-react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { WorkerCard } from './components/WorkerCard';
import { CategoryCard } from './components/CategoryCard';
import { WorkerDetailModal } from './components/WorkerDetailModal';
import { HireModal } from './components/HireModal';
import { AIEstimatorModal } from './components/AIEstimatorModal';
import { VoiceSearchModal } from './components/VoiceSearchModal';
import { MandiRatesView } from './components/MandiRatesView';
import { WageReceiptModal } from './components/WageReceiptModal';
import { SafetyHelplineModal } from './components/SafetyHelplineModal';
import { WorkerRegistrationModal } from './components/WorkerRegistrationModal';
import { initialWorkers, categories, localities, sampleBookings } from './data';
import { View, Worker, BookingRequest, Language, UserRole } from './types';
import { translations } from './utils/translations';

export default function App() {
  // Localization & Role State
  const [language, setLanguage] = useState<Language>('hi');
  const [userRole, setUserRole] = useState<UserRole>('hirer');

  // Navigation & View State
  const [activeView, setActiveView] = useState<View>('home');

  // Workers & Bookings Data (Persisted to localStorage)
  const [workersList, setWorkersList] = useState<Worker[]>(() => {
    const saved = localStorage.getItem('dlc_workers');
    return saved ? JSON.parse(saved) : initialWorkers;
  });

  const [bookings, setBookings] = useState<BookingRequest[]>(() => {
    const saved = localStorage.getItem('dlc_bookings');
    return saved ? JSON.parse(saved) : sampleBookings;
  });

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrade, setSelectedTrade] = useState<string | null>(null);
  const [selectedLocality, setSelectedLocality] = useState<string>('All Localities');
  const [sortBy, setSortBy] = useState<'rating' | 'price_low' | 'experience'>('rating');
  const [onlyAvailableToday, setOnlyAvailableToday] = useState(false);
  const [onlyAadhaarVerified, setOnlyAadhaarVerified] = useState(false);

  // Modals State
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  const [bookingWorker, setBookingWorker] = useState<Worker | null>(null);
  const [showHireModal, setShowHireModal] = useState(false);
  const [showEstimatorModal, setShowEstimatorModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [showHelplineModal, setShowHelplineModal] = useState(false);
  const [showRegisterWorkerModal, setShowRegisterWorkerModal] = useState(false);
  const [selectedReceiptBooking, setSelectedReceiptBooking] = useState<BookingRequest | null>(null);

  // Worker Attendance Toggle for Worker Hub mode
  const [isWorkerAtChowkToday, setIsWorkerAtChowkToday] = useState(true);

  // Translation shortcut
  const t = translations[language];

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('dlc_workers', JSON.stringify(workersList));
  }, [workersList]);

  useEffect(() => {
    localStorage.setItem('dlc_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Filtering Logic
  const filteredWorkers = workersList
    .filter((w) => {
      const matchesTrade = selectedTrade ? w.profession.toLowerCase() === selectedTrade.toLowerCase() : true;
      const matchesLocality =
        selectedLocality === 'All Localities' || w.location === selectedLocality;
      const matchesSearch =
        w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.profession.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        w.standLocation.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesAvailability = onlyAvailableToday ? w.isAvailableToday : true;
      const matchesAadhaar = onlyAadhaarVerified ? w.isAadhaarVerified : true;

      return (
        matchesTrade &&
        matchesLocality &&
        matchesSearch &&
        matchesAvailability &&
        matchesAadhaar
      );
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price_low') return a.dailyRate - b.dailyRate;
      if (sortBy === 'experience') return b.experience - a.experience;
      return 0;
    });

  // Handle new booking
  const handleAddBooking = (newBooking: BookingRequest) => {
    setBookings((prev) => [newBooking, ...prev]);
    setActiveView('requests');
  };

  // Handle register new worker
  const handleRegisterWorker = (newWorker: Worker) => {
    setWorkersList((prev) => [newWorker, ...prev]);
    setSelectedWorker(newWorker);
  };

  // Handle Complete Booking
  const handleCompleteBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, status: 'completed' as const } : b
      )
    );
  };

  // Handle Cancel Booking
  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
      )
    );
  };

  // Active bookings count
  const activeBookingsCount = bookings.filter(
    (b) => b.status === 'accepted' || b.status === 'in-progress' || b.status === 'pending'
  ).length;

  return (
    <div className="min-h-screen bg-slate-100/60 font-sans text-slate-900 antialiased selection:bg-amber-200">
      {/* App Header */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        userRole={userRole}
        onRoleToggle={setUserRole}
        onOpenHelpline={() => setShowHelplineModal(true)}
        onOpenPostJob={() => {
          setBookingWorker(null);
          setShowHireModal(true);
        }}
      />

      {/* Main View Router */}
      <main className="max-w-5xl mx-auto">
        {/* VIEW 1: HOME */}
        {activeView === 'home' && (
          <div className="p-4 sm:p-6 space-y-6 pb-24 animate-in fade-in duration-150">
            {/* Search Bar + Voice Button */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder={t.search_placeholder}
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.length > 1) setActiveView('browse');
                  }}
                  className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl border border-slate-200 shadow-xs text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>

              <button
                onClick={() => setShowVoiceModal(true)}
                className="p-3 bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 rounded-2xl shadow-xs hover:from-amber-600 hover:to-amber-700 transition-all flex items-center justify-center shrink-0 cursor-pointer"
                title={t.voice_search}
              >
                <Mic size={18} />
              </button>
            </div>

            {/* Live Chowk Morning Status Card */}
            <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950 text-white rounded-3xl p-5 shadow-md relative overflow-hidden">
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      Dhamanker Naka Live Morning Stand
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                    {workersList.filter((w) => w.isAvailableToday).length * 4}+ {t.workers_standing}
                  </h2>
                  <p className="text-xs text-slate-300">
                    Average Daily Wage: <strong className="text-amber-300">₹600 - ₹1100</strong> • Weather: Clear for outdoor work
                  </p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setBookingWorker(null);
                      setShowHireModal(true);
                    }}
                    className="flex-1 sm:flex-initial bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
                  >
                    <span>+</span>
                    <span>{t.post_requirement}</span>
                  </button>

                  <button
                    onClick={() => setShowEstimatorModal(true)}
                    className="bg-white/10 hover:bg-white/20 text-white font-bold px-3 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors border border-white/15"
                  >
                    <Sparkles size={14} className="text-amber-400" />
                    <span className="hidden xs:inline">AI Estimator</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Action Tools Bar */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <button
                onClick={() => setShowEstimatorModal(true)}
                className="p-3 sm:p-4 bg-white rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-xs transition-all text-left flex flex-col justify-between"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-2">
                  <Sparkles size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{t.ai_estimator}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Gemini Cost Calculator</p>
                </div>
              </button>

              <button
                onClick={() => setActiveView('rates')}
                className="p-3 sm:p-4 bg-white rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-xs transition-all text-left flex flex-col justify-between"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center mb-2">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{t.mandi_rates}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Dhamanker Rate Card</p>
                </div>
              </button>

              <button
                onClick={() => setShowRegisterWorkerModal(true)}
                className="p-3 sm:p-4 bg-white rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-xs transition-all text-left flex flex-col justify-between"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-2">
                  <UserPlus size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Worker Registration</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Join Chowk Today</p>
                </div>
              </button>
            </div>

            {/* Find Workers by Trade Categories */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {t.find_workers}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Select a skill to view verified workers at Dhamanker Naka
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedTrade(null);
                    setActiveView('browse');
                  }}
                  className="text-xs font-bold text-amber-700 hover:underline flex items-center gap-0.5"
                >
                  <span>{t.view_all}</span>
                  <ChevronRight size={14} />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {categories.map((c) => (
                  <CategoryCard
                    key={c.name}
                    name={c.name}
                    hindiName={c.hindiName}
                    marathiName={c.marathiName}
                    icon={c.icon}
                    avgDailyRate={c.avgDailyRate}
                    availableCount={c.availableCount}
                    language={language}
                    isSelected={selectedTrade === c.name}
                    onClick={() => {
                      setSelectedTrade(c.name);
                      setActiveView('browse');
                    }}
                  />
                ))}
              </div>
            </section>

            {/* Available Near You / Stand Spotlight */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {t.available_near_you}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Standing under Dhamanker Flyover & nearby naka stands today
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedTrade(null);
                    setActiveView('browse');
                  }}
                  className="text-xs font-bold text-amber-700 hover:underline"
                >
                  {t.view_all} ({workersList.length})
                </button>
              </div>

              <div className="space-y-3">
                {workersList.slice(0, 4).map((w) => (
                  <WorkerCard
                    key={w.id}
                    worker={w}
                    language={language}
                    onClick={(worker) => setSelectedWorker(worker)}
                    onBook={(worker) => {
                      setBookingWorker(worker);
                      setShowHireModal(true);
                    }}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: BROWSE & DIRECTORY */}
        {activeView === 'browse' && (
          <div className="p-4 sm:p-6 space-y-4 pb-24 animate-in fade-in duration-150">
            {/* Top Search & Voice Row */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder={t.search_placeholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 shadow-xs"
                />
              </div>
              <button
                onClick={() => setShowVoiceModal(true)}
                className="p-3 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-2xl shadow-xs"
                title="Voice Search"
              >
                <Mic size={18} />
              </button>
            </div>

            {/* Trade Category Horizontal Scroll Chips */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setSelectedTrade(null)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-colors ${
                  selectedTrade === null
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {t.filter_all}
              </button>
              {categories.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedTrade(selectedTrade === c.name ? null : c.name)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-colors flex items-center gap-1.5 ${
                    selectedTrade === c.name
                      ? 'bg-amber-500 text-slate-950 font-black ring-2 ring-amber-500/20'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{c.icon}</span>
                  <span>{c.name}</span>
                </button>
              ))}
            </div>

            {/* Locality & Sorting Filter Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white p-3 rounded-2xl border border-slate-200 text-xs">
              {/* Locality Stand selector */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-0.5">Locality Stand:</span>
                <select
                  value={selectedLocality}
                  onChange={(e) => setSelectedLocality(e.target.value)}
                  className="w-full bg-slate-50 p-1.5 rounded-lg border border-slate-200 font-medium"
                >
                  {localities.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Sort By selector */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-0.5">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full bg-slate-50 p-1.5 rounded-lg border border-slate-200 font-medium"
                >
                  <option value="rating">Top Rated ⭐</option>
                  <option value="price_low">Lowest Daily Rate (₹)</option>
                  <option value="experience">Most Experienced</option>
                </select>
              </div>

              {/* Toggle Available Today */}
              <div className="flex items-center gap-1.5 pt-3">
                <input
                  type="checkbox"
                  id="availToday"
                  checked={onlyAvailableToday}
                  onChange={(e) => setOnlyAvailableToday(e.target.checked)}
                  className="w-4 h-4 text-amber-600 rounded-sm"
                />
                <label htmlFor="availToday" className="text-[11px] font-semibold text-slate-700 cursor-pointer">
                  {t.active_now}
                </label>
              </div>

              {/* Toggle Aadhaar Verified */}
              <div className="flex items-center gap-1.5 pt-3">
                <input
                  type="checkbox"
                  id="aadhaarOnly"
                  checked={onlyAadhaarVerified}
                  onChange={(e) => setOnlyAadhaarVerified(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded-sm"
                />
                <label htmlFor="aadhaarOnly" className="text-[11px] font-semibold text-slate-700 cursor-pointer">
                  {t.aadhaar_verified}
                </label>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex items-center justify-between text-xs text-slate-600 px-1">
              <span>
                Showing <strong>{filteredWorkers.length}</strong> verified worker(s)
              </span>
              {(selectedTrade || selectedLocality !== 'All Localities' || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedTrade(null);
                    setSelectedLocality('All Localities');
                    setSearchQuery('');
                    setOnlyAvailableToday(false);
                    setOnlyAadhaarVerified(false);
                  }}
                  className="text-amber-700 font-bold hover:underline"
                >
                  {t.reset_filter}
                </button>
              )}
            </div>

            {/* Workers List */}
            {filteredWorkers.length > 0 ? (
              <div className="space-y-3">
                {filteredWorkers.map((w) => (
                  <WorkerCard
                    key={w.id}
                    worker={w}
                    language={language}
                    onClick={(worker) => setSelectedWorker(worker)}
                    onBook={(worker) => {
                      setBookingWorker(worker);
                      setShowHireModal(true);
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                  <Search size={22} />
                </div>
                <p className="text-sm font-bold text-slate-800">{t.no_workers_found}</p>
                <p className="text-xs text-slate-500">
                  Try selecting another skill category or clearing location filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedTrade(null);
                    setSelectedLocality('All Localities');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs"
                >
                  {t.reset_filter}
                </button>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: MANDI RATES */}
        {activeView === 'rates' && (
          <MandiRatesView
            language={language}
            onSelectTradeForSearch={(trade) => {
              setSelectedTrade(trade);
              setActiveView('browse');
            }}
            onOpenEstimator={() => setShowEstimatorModal(true)}
          />
        )}

        {/* VIEW 4: MY BOOKINGS & REQUESTS */}
        {activeView === 'requests' && (
          <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-5 pb-24 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-black text-slate-900">
                  {t.nav_requests} ({bookings.length})
                </h1>
                <p className="text-xs text-slate-500">
                  Manage your active worker bookings, daily wages, and receipts
                </p>
              </div>

              <button
                onClick={() => {
                  setBookingWorker(null);
                  setShowHireModal(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-xs"
              >
                + New Booking
              </button>
            </div>

            {bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-3"
                  >
                    {/* Status Pill & ID */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-400">
                          #{booking.id}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            booking.status === 'completed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : booking.status === 'in-progress'
                              ? 'bg-blue-100 text-blue-800 animate-pulse'
                              : booking.status === 'accepted'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400">{booking.createdAt}</span>
                    </div>

                    {/* Worker / Trade Info */}
                    <div className="flex items-start gap-3">
                      {booking.workerAvatar ? (
                        <img
                          src={booking.workerAvatar}
                          alt={booking.workerName}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-sm">
                          {booking.trade[0]}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-900 text-sm">
                          {booking.workerName || `${booking.workerCount} ${booking.trade}(s)`}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {booking.trade} • {booking.workDate} • {booking.timing}
                        </p>
                        <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
                          <MapPin size={12} className="text-red-500 shrink-0" />
                          <span className="truncate">{booking.siteAddress}</span>
                        </p>
                      </div>
                    </div>

                    {/* Wage Calculation Summary */}
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-500">Agreed Daily Wage:</span>
                        <p className="font-bold text-slate-900">
                          ₹{booking.dailyWageOffer} / worker / day ({booking.totalDays} days)
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-500">Total Wage:</span>
                        <p className="text-sm font-black text-amber-950">
                          ₹{booking.totalWagePaid || (booking.dailyWageOffer * booking.totalDays * booking.workerCount)}
                        </p>
                      </div>
                    </div>

                    {/* Actions Bar */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex gap-2">
                        {booking.workerPhone && (
                          <a
                            href={`tel:${booking.workerPhone}`}
                            className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs flex items-center gap-1 hover:bg-blue-100 transition-colors"
                          >
                            <Phone size={13} />
                            <span>Call Worker</span>
                          </a>
                        )}
                        <button
                          onClick={() => setSelectedReceiptBooking(booking)}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs flex items-center gap-1 hover:bg-slate-200 transition-colors"
                        >
                          <FileText size={13} />
                          <span>{t.receipt}</span>
                        </button>
                      </div>

                      {booking.status !== 'completed' && booking.status !== 'cancelled' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600 font-semibold text-xs hover:bg-slate-200"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleCompleteBooking(booking.id)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                          >
                            Mark Completed & Settle Wage
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-3">
                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto">
                  <FileText size={24} />
                </div>
                <h3 className="font-bold text-slate-800">No active bookings yet</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Hire verified masons, electricians, plumbers or painters from Dhamanker Naka Chowk now.
                </p>
                <button
                  onClick={() => {
                    setBookingWorker(null);
                    setShowHireModal(true);
                  }}
                  className="px-4 py-2.5 bg-amber-500 text-slate-950 font-black rounded-xl text-xs"
                >
                  Hire Worker Now
                </button>
              </div>
            )}
          </div>
        )}

        {/* VIEW 5: WORKER HUB / PROFILE */}
        {activeView === 'profile' && (
          <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-6 pb-24 animate-in fade-in duration-150">
            {/* Profile Overview Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-2xl shadow-sm">
                    {userRole === 'worker' ? 'W' : 'E'}
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-slate-900">
                      {userRole === 'worker' ? 'Dhamanker Naka Worker Hub' : 'Contractor / Employer Profile'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Location: Dhamanker Naka, Bhiwandi, Maharashtra
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setUserRole(userRole === 'hirer' ? 'worker' : 'hirer')}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
                >
                  Switch Role
                </button>
              </div>

              {/* Worker Chowk Beacon Toggle (For Worker Mode) */}
              {userRole === 'worker' && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-emerald-950 text-xs sm:text-sm">
                        Chowk Attendance Beacon / चौक पर उपस्थिति
                      </h3>
                      <p className="text-[11px] text-emerald-700">
                        Signal to contractors that you are standing at Dhamanker Naka right now
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isWorkerAtChowkToday}
                        onChange={(e) => setIsWorkerAtChowkToday(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                    </label>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                    <CheckCircle2 size={13} />
                    {isWorkerAtChowkToday ? 'You are LIVE on the chowk map & contractor searches' : 'You are currently marked as resting/booked'}
                  </span>
                </div>
              )}

              {/* Quick Actions for Worker */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setShowRegisterWorkerModal(true)}
                  className="p-3.5 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 text-left transition-colors"
                >
                  <p className="text-xs font-bold text-slate-900">Register / Update Profile</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Add skills, Aadhaar & daily rate</p>
                </button>

                <button
                  onClick={() => setShowHelplineModal(true)}
                  className="p-3.5 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 text-left transition-colors"
                >
                  <p className="text-xs font-bold text-slate-900">Worker Safety & Helpline</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">e-Shram & emergency support</p>
                </button>
              </div>
            </div>

            {/* App Settings & Language */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Language / भाषा निवडा
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { code: 'hi' as Language, name: 'हिंदी (Hindi)' },
                  { code: 'mr' as Language, name: 'मराठी (Marathi)' },
                  { code: 'en' as Language, name: 'English' },
                  { code: 'gu' as Language, name: 'ગુજરાતી (Gujarati)' },
                ].map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`p-2.5 rounded-xl text-xs font-bold text-center border transition-all ${
                      language === l.code
                        ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODALS */}
      {/* 1. Worker Detail Modal */}
      {selectedWorker && (
        <WorkerDetailModal
          worker={selectedWorker}
          language={language}
          onClose={() => setSelectedWorker(null)}
          onBook={(worker) => {
            setSelectedWorker(null);
            setBookingWorker(worker);
            setShowHireModal(true);
          }}
        />
      )}

      {/* 2. Hire / Book Worker Modal */}
      {showHireModal && (
        <HireModal
          worker={bookingWorker}
          language={language}
          onClose={() => {
            setShowHireModal(false);
            setBookingWorker(null);
          }}
          onSubmitBooking={handleAddBooking}
        />
      )}

      {/* 3. AI Cost & Labour Estimator Modal */}
      {showEstimatorModal && (
        <AIEstimatorModal
          language={language}
          onClose={() => setShowEstimatorModal(false)}
        />
      )}

      {/* 4. Voice Search Modal */}
      {showVoiceModal && (
        <VoiceSearchModal
          language={language}
          onClose={() => setShowVoiceModal(false)}
          onApplyQuery={(trade, locality, queryText) => {
            if (trade) setSelectedTrade(trade);
            if (locality) setSelectedLocality(locality);
            if (queryText) setSearchQuery(queryText);
            setActiveView('browse');
          }}
        />
      )}

      {/* 5. Wage Receipt Modal */}
      {selectedReceiptBooking && (
        <WageReceiptModal
          booking={selectedReceiptBooking}
          onClose={() => setSelectedReceiptBooking(null)}
        />
      )}

      {/* 6. Safety & Helpline Modal */}
      {showHelplineModal && (
        <SafetyHelplineModal
          language={language}
          onClose={() => setShowHelplineModal(false)}
        />
      )}

      {/* 7. Worker Registration Modal */}
      {showRegisterWorkerModal && (
        <WorkerRegistrationModal
          language={language}
          onClose={() => setShowRegisterWorkerModal(false)}
          onRegisterWorker={handleRegisterWorker}
        />
      )}

      {/* Persistent Bottom Navigation */}
      <BottomNav
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          if (view === 'home') setSelectedTrade(null);
        }}
        language={language}
        userRole={userRole}
        activeRequestsCount={activeBookingsCount}
      />
    </div>
  );
}
