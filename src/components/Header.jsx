import React from 'react';
import { ShieldCheck, Globe, Bike } from 'lucide-react';

export default function Header({ lang, setLang, t }) {
  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'te' : 'en');
  };

  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="w-5 h-5 text-slate-950 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-tight text-white text-lg">RELAY</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Buyer Portal
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium leading-none">
              Revithalize Mobility
            </p>
          </div>
        </div>

        {/* Telugu Toggle Button */}
        <button
          onClick={toggleLanguage}
          type="button"
          aria-label="Switch Language"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 transition-all active:scale-95 cursor-pointer shadow-sm"
        >
          <Globe className="w-3.5 h-3.5 text-emerald-400" />
          <span>{lang === 'en' ? 'తెలుగు' : 'English'}</span>
        </button>
      </div>
    </header>
  );
}
