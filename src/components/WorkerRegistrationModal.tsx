import React, { useState } from 'react';
import { X, UserPlus, CheckCircle2, ShieldCheck, MapPin, HardHat } from 'lucide-react';
import { Worker, Language } from '../types';
import { localities } from '../data';

interface Props {
  language: Language;
  onClose: () => void;
  onRegisterWorker: (worker: Worker) => void;
}

export const WorkerRegistrationModal = ({ language, onClose, onRegisterWorker }: Props) => {
  const [name, setName] = useState('');
  const [profession, setProfession] = useState('Mason');
  const [dailyRate, setDailyRate] = useState(900);
  const [experience, setExperience] = useState(5);
  const [location, setLocation] = useState('Dhamanker Naka Main Stand');
  const [standLocation, setStandLocation] = useState('Under Dhamanker Flyover');
  const [phone, setPhone] = useState('');
  const [skillsInput, setSkillsInput] = useState('Brick Work, Plastering, Concrete');
  const [hasSafetyKit, setHasSafetyKit] = useState(true);
  const [isAadhaarVerified, setIsAadhaarVerified] = useState(true);
  const [bio, setBio] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert('Please fill in your name and phone number.');
      return;
    }

    const skillsArray = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const newWorker: Worker = {
      id: `w-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      profession,
      dailyRate: Number(dailyRate),
      overtimeRate: Math.round(Number(dailyRate) / 7),
      experience: Number(experience),
      location,
      standLocation: standLocation.trim() || 'Dhamanker Naka Stand',
      rating: 5.0,
      reviewCount: 1,
      skills: skillsArray.length > 0 ? skillsArray : ['General Work'],
      isAvailableToday: true,
      phone: phone.trim().startsWith('+91') ? phone.trim() : `+91${phone.trim()}`,
      whatsapp: phone.trim().replace(/[^0-9]/g, ''),
      avatar: `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      isAadhaarVerified,
      isSkillTested: true,
      hasSafetyKit,
      languagesSpoken: ['Hindi', 'Marathi'],
      portfolioImages: [],
      bio: bio.trim() || `Experienced ${profession} available at Dhamanker Naka Chowk.`,
      completedJobsCount: 1,
    };

    setIsRegistered(true);
    setTimeout(() => {
      onRegisterWorker(newWorker);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 my-6 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-emerald-700 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-white text-emerald-700 flex items-center justify-center font-bold">
              <UserPlus size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold">Worker Registration / कारीगर पंजीकरण</h2>
              <p className="text-xs text-emerald-100">Join Dhamanker Naka Digital Labour Chowk</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-emerald-800 text-emerald-100 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {isRegistered ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-900">
              Registration Successful! / स्वागत है
            </h3>
            <p className="text-xs text-slate-600">
              Your profile is now live for contractors at Dhamanker Naka Chowk.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
            {/* Full Name & Trade */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name / पूरा नाम *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Raju Mistri"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Trade / काम का प्रकार *
                </label>
                <select
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                >
                  <option value="Mason">Mason (राजमिस्त्री)</option>
                  <option value="Helper">Helper (मजदूर / बेलदार)</option>
                  <option value="Electrician">Electrician (इलेक्ट्रीशियन)</option>
                  <option value="Plumber">Plumber (प्लंबर)</option>
                  <option value="Painter">Painter (रंगारी)</option>
                  <option value="Tile Mistri">Tile Mistri (टाइल मिस्त्री)</option>
                  <option value="Carpenter">Carpenter (सुतार / बढ़ई)</option>
                  <option value="Hamal">Hamal / Loader (हमाल)</option>
                  <option value="Driver">Driver (चालक)</option>
                </select>
              </div>
            </div>

            {/* Daily Wage & Experience */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Expected Daily Rate (₹/दिन) *
                </label>
                <input
                  type="number"
                  min="400"
                  step="50"
                  required
                  value={dailyRate}
                  onChange={(e) => setDailyRate(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Experience (Years / साल)
                </label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={experience}
                  onChange={(e) => setExperience(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>
            </div>

            {/* Mobile / Phone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mobile Number (Calling & WhatsApp) *
              </label>
              <input
                type="tel"
                required
                placeholder="98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>

            {/* Locality & Stand Details */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Chowk Stand Area
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                >
                  {localities.filter(l => l !== 'All Localities').map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Exact Stand Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Under Flyover Pillar #5"
                  value={standLocation}
                  onChange={(e) => setStandLocation(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
            </div>

            {/* Skills Tags */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Key Skills (comma separated)
              </label>
              <input
                type="text"
                placeholder="e.g. Brick Work, Plastering, Concrete Slab"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            {/* Safety & Verification Checkboxes */}
            <div className="space-y-2 bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasSafetyKit}
                  onChange={(e) => setHasSafetyKit(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded-sm"
                />
                <span className="font-semibold text-slate-800 flex items-center gap-1">
                  <HardHat size={13} className="text-emerald-600" />
                  I have my own Safety Kit (Boots / Helmet / Gloves)
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAadhaarVerified}
                  onChange={(e) => setIsAadhaarVerified(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded-sm"
                />
                <span className="font-semibold text-slate-800 flex items-center gap-1">
                  <ShieldCheck size={13} className="text-blue-600" />
                  I agree to Aadhaar identification check at Dhamanker Naka Chowk
                </span>
              </label>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Short Description / अपने काम के बारे में बताएं
              </label>
              <textarea
                rows={2}
                placeholder="e.g. 8 years experience in residential plastering and boundary walls..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs resize-none"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-2 py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs"
              >
                Register & Go Live on Chowk
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
