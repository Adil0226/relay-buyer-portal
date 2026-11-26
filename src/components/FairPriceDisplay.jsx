import React from 'react';
import { IndianRupee, TrendingUp, Info } from 'lucide-react';

export default function FairPriceDisplay({ fairPrice, t, lang }) {
  if (!fairPrice) return null;

  const priceText =
    lang === 'te' && fairPrice.formattedTextTe
      ? fairPrice.formattedTextTe
      : fairPrice.formattedText || `Rs. ${fairPrice.min?.toLocaleString()} – Rs. ${fairPrice.max?.toLocaleString()}`;

  const basisNote =
    lang === 'te' && fairPrice.basisNoteTe
      ? fairPrice.basisNoteTe
      : fairPrice.basisNoteEn || fairPrice.basisNote;

  return (
    <div className="w-full bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border-2 border-emerald-500/40 rounded-2xl p-5 shadow-xl relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute -right-8 -top-8 w-28 h-28 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            {t.fairPriceTitle}
          </span>
        </div>
        <span className="text-[10px] font-semibold text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full border border-slate-700">
          Sai Charan Price API
        </span>
      </div>

      {/* Large text fair price display */}
      <div className="py-2">
        <div className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-baseline gap-1 text-emerald-300">
          <span>{priceText}</span>
        </div>
      </div>

      {/* One plain-language note explaining what the range is based on */}
      <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-start gap-2 text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-2.5 rounded-xl">
        <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <p className="font-normal text-slate-300">
          {basisNote}
        </p>
      </div>

      <div className="mt-2 text-[10px] text-slate-400 text-right font-medium">
        {t.fairPricePoweredBy}
      </div>
    </div>
  );
}
