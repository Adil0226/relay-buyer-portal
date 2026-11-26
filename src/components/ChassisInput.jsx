import React, { useState } from 'react';
import { Search, Loader2, Sparkles, AlertCircle } from 'lucide-react';

export default function ChassisInput({ onSearch, isLoading, t, lang }) {
  const [chassis, setChassis] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    // Only allow alphanumeric characters, auto-uppercase, max 5 chars
    const rawVal = e.target.value.replace(/[^a-zA-Z0-9]/g, '');
    const upper = rawVal.toUpperCase().slice(0, 5);
    setChassis(upper);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (chassis.length < 5) {
      setError(lang === 'en' ? 'Please enter exactly 5 characters.' : 'దయచేసి ఖచ్చితంగా 5 అక్షరాలు నమోదు చేయండి.');
      return;
    }
    setError('');
    onSearch(chassis);
  };

  const handleQuickPick = (sampleCode) => {
    setChassis(sampleCode);
    setError('');
    onSearch(sampleCode);
  };

  return (
    <div className="w-full bg-slate-900/80 rounded-2xl p-5 border border-slate-800 shadow-xl backdrop-blur-sm">
      <div className="mb-3">
        <label htmlFor="chassis-input" className="block text-sm font-semibold text-slate-200 mb-1">
          {t.enterChassisPrompt}
        </label>
        <p className="text-xs text-slate-400 leading-relaxed">
          {t.chassisHelper}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Single Input Field */}
        <div className="relative">
          <input
            id="chassis-input"
            type="text"
            maxLength={5}
            value={chassis}
            onChange={handleChange}
            placeholder="e.g. AB123"
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck="false"
            className="w-full bg-slate-950 border-2 border-slate-700 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 rounded-xl px-4 py-3.5 text-center text-2xl font-mono font-bold tracking-[0.25em] text-white placeholder:text-slate-600 placeholder:text-base placeholder:tracking-normal outline-none transition-all"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-500 pointer-events-none">
            {chassis.length}/5
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-1.5 text-xs text-rose-400 font-medium">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* One Big Verify Button */}
        <button
          type="submit"
          disabled={isLoading || chassis.length === 0}
          className="w-full h-12 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 font-bold rounded-xl text-base shadow-lg shadow-emerald-950/40 hover:shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-slate-950" />
              <span>{t.verifying}</span>
            </>
          ) : (
            <>
              <Search className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              <span>{t.verifyButton}</span>
            </>
          )}
        </button>
      </form>

      {/* Quick Test Samples for fast evaluation */}
      <div className="mt-4 pt-3.5 border-t border-slate-800/80">
        <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 mb-2">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>{t.quickTryTitle}</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => handleQuickPick('AB123')}
            className="px-2 py-1.5 rounded-lg text-[11px] font-mono font-bold bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-800/50 text-emerald-300 transition-all active:scale-95 cursor-pointer text-center"
          >
            AB123
            <span className="block text-[9px] font-sans font-normal text-emerald-400/80 mt-0.5">
              {lang === 'en' ? 'Valid Record' : 'ధృవీకృతం'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleQuickPick('CD456')}
            className="px-2 py-1.5 rounded-lg text-[11px] font-mono font-bold bg-rose-950/50 hover:bg-rose-900/60 border border-rose-800/50 text-rose-300 transition-all active:scale-95 cursor-pointer text-center"
          >
            CD456
            <span className="block text-[9px] font-sans font-normal text-rose-400/80 mt-0.5">
              {lang === 'en' ? 'Tampered' : 'తారుమారు'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleQuickPick('EF789')}
            className="px-2 py-1.5 rounded-lg text-[11px] font-mono font-bold bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/60 text-slate-300 transition-all active:scale-95 cursor-pointer text-center"
          >
            EF789
            <span className="block text-[9px] font-sans font-normal text-slate-400 mt-0.5">
              {lang === 'en' ? 'No Match' : 'రికార్డు లేదు'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
