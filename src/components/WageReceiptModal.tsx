import { useRef } from 'react';
import { X, Printer, CheckCircle, ShieldCheck, Download, Share2, MapPin } from 'lucide-react';
import { BookingRequest } from '../types';

interface Props {
  booking: BookingRequest;
  onClose: () => void;
}

export const WageReceiptModal = ({ booking, onClose }: Props) => {
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 my-6 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              ₹
            </div>
            <div>
              <h2 className="text-base font-bold">Digital Wage Receipt</h2>
              <p className="text-xs text-slate-400">Dhamanker Naka Labour Chowk</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Printable Receipt Content */}
        <div ref={receiptRef} className="p-6 space-y-4 bg-white text-slate-900 text-xs">
          {/* Chowk Seal & Title */}
          <div className="text-center pb-4 border-b border-dashed border-slate-300">
            <h3 className="text-base font-black uppercase tracking-tight text-slate-900">
              Dhamanker Naka Labour Market
            </h3>
            <p className="text-[11px] text-slate-500">Bhiwandi, Thane, Maharashtra</p>
            <span className="inline-block mt-1 bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md text-[10px]">
              ✓ Verified Daily Wage Payout
            </span>
          </div>

          {/* Receipt Meta */}
          <div className="grid grid-cols-2 gap-2 text-slate-600">
            <div>
              <span className="text-[10px] text-slate-400 block">Receipt No:</span>
              <span className="font-mono font-bold text-slate-900">#DLC-{booking.id}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block">Date & Time:</span>
              <span className="font-semibold text-slate-900">{booking.createdAt}</span>
            </div>
          </div>

          {/* Worker & Employer Info */}
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Worker / कारीगर:</span>
              <span className="font-bold text-slate-900">{booking.workerName || booking.trade}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Trade:</span>
              <span className="font-semibold text-slate-900">{booking.trade} ({booking.workerCount} workers)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Employer / ठेकेदार:</span>
              <span className="font-semibold text-slate-900">{booking.employerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Site Location:</span>
              <span className="font-semibold text-slate-900 text-right max-w-[200px] truncate">{booking.siteAddress}</span>
            </div>
          </div>

          {/* Wage Calculation Breakdown */}
          <div className="space-y-1.5 pt-2">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span>Daily Wage Rate</span>
              <span className="font-semibold">₹{booking.dailyWageOffer} / worker / day</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span>Duration</span>
              <span className="font-semibold">{booking.totalDays} day(s) ({booking.timing.split('(')[0].trim()})</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span>Worker Count</span>
              <span className="font-semibold">{booking.workerCount} Person(s)</span>
            </div>
            <div className="flex justify-between py-2 text-sm font-black text-slate-900 bg-amber-50 px-3 rounded-xl border border-amber-200">
              <span>Total Wage Payout</span>
              <span className="text-amber-950 text-base">₹{booking.totalWagePaid || (booking.dailyWageOffer * booking.totalDays * booking.workerCount)}</span>
            </div>
          </div>

          {/* QR Verification & Stamp */}
          <div className="pt-3 border-t border-dashed border-slate-300 flex items-center justify-between text-[11px] text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-slate-900 text-white rounded-lg flex items-center justify-center font-mono text-[9px] text-center p-1 font-bold">
                QR VERIFIED
              </div>
              <div>
                <p className="font-bold text-slate-800">Dhamanker Naka Stand</p>
                <p className="text-[10px]">Labour ID Check OK</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle size={12} />
                PAID & SETTLED
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <Printer size={15} />
            <span>Print Receipt</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
