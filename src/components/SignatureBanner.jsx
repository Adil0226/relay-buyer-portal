import React from 'react';
import { CheckCircle2, ShieldAlert, AlertTriangle, FileQuestion } from 'lucide-react';

export default function SignatureBanner({ status, t, lang }) {
  if (status === 'VALID') {
    return (
      <div className="w-full bg-emerald-950/80 border-2 border-emerald-500 rounded-2xl p-4 shadow-lg shadow-emerald-950/50 flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-emerald-500 text-slate-950 shrink-0 mt-0.5">
          <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-base sm:text-lg font-extrabold text-emerald-200 tracking-tight leading-snug">
            {t.bannerValid}
          </h2>
          <p className="text-xs text-emerald-400/90 mt-0.5 font-medium">
            {lang === 'en'
              ? 'Cryptographically verified with RELAY Root Key • Ledger integrity intact'
              : 'RELAY రూట్ కీతో ధృవీకరించబడింది • లెడ్జర్ రికార్డు సురక్షితమైనది'}
          </p>
        </div>
      </div>
    );
  }

  if (status === 'INVALID') {
    return (
      <div className="w-full bg-rose-950/85 border-2 border-rose-500 rounded-2xl p-4 shadow-lg shadow-rose-950/50 flex items-start gap-3.5 animate-pulse-subtle">
        <div className="p-2 rounded-xl bg-rose-500 text-white shrink-0 mt-0.5">
          <ShieldAlert className="w-6 h-6 stroke-[2.5]" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-base sm:text-lg font-extrabold text-rose-200 tracking-tight leading-snug">
            {t.bannerInvalid}
          </h2>
          <p className="text-xs text-rose-300/90 mt-1 font-medium">
            {t.tamperedWarning}
          </p>
        </div>
      </div>
    );
  }

  if (status === 'NOT_FOUND') {
    return (
      <div className="w-full bg-slate-900 border border-slate-700 rounded-2xl p-4 shadow-md flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-slate-800 text-slate-300 shrink-0 mt-0.5">
          <FileQuestion className="w-6 h-6 stroke-[2]" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-base sm:text-lg font-bold text-slate-200 tracking-tight leading-snug">
            {t.bannerNoMatch}
          </h2>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            {t.bannerNoMatchDesc}
          </p>
        </div>
      </div>
    );
  }

  return null;
}
