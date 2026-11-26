import React from 'react';
import { Shield, Sparkles } from 'lucide-react';

export default function Footer({ t }) {
  return (
    <footer className="w-full mt-10 pb-8 text-center px-4">
      <div className="max-w-md mx-auto border-t border-slate-800/80 pt-6">
        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium">
          <Shield className="w-3.5 h-3.5 text-emerald-500" />
          <span>{t.footerText}</span>
        </div>
        <p className="text-[11px] text-slate-400 mt-2 max-w-xs mx-auto leading-normal">
          {t.disclaimer}
        </p>
        <div className="mt-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-slate-900 border border-slate-800 text-slate-400">
          <span>Adil (SD/03) • Sprint Delivery</span>
        </div>
      </div>
    </footer>
  );
}
