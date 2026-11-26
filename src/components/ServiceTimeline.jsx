import React from 'react';
import { History, CheckCircle2, AlertOctagon, Clock, Wrench } from 'lucide-react';

export default function ServiceTimeline({ history, t, lang }) {
  if (!history || history.length === 0) return null;

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800">
        <History className="w-5 h-5 text-emerald-400" />
        <div>
          <h3 className="text-base font-extrabold text-white tracking-tight">
            {t.serviceHistoryTitle}
          </h3>
          <p className="text-[11px] text-slate-400 font-medium">
            {t.serviceHistorySubtitle}
          </p>
        </div>
      </div>

      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-800">
        {history.map((item, idx) => {
          // If this item is an explicit gap card
          if (item.gapMonths) {
            const isWarning = item.isSignificantGap || item.gapMonths >= 15;
            const gapLabelText = t.gapLabel.replace('{months}', item.gapMonths);

            return (
              <div
                key={`gap-${idx}`}
                className={`relative -ml-6 pl-6 py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                  isWarning
                    ? 'bg-amber-950/40 border-amber-600/50 text-amber-300 shadow-sm'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Clock className={`w-3.5 h-3.5 ${isWarning ? 'text-amber-400' : 'text-slate-500'}`} />
                  <span>{gapLabelText}</span>
                </div>
                {isWarning && (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {lang === 'en' ? 'Long Interval' : 'సుదీర్ఘ గ్యాప్'}
                  </span>
                )}
              </div>
            );
          }

          // Normal service entry
          const serviceName = lang === 'te' && item.serviceTypeTe ? item.serviceTypeTe : item.serviceType;

          return (
            <div key={item.id || `srv-${idx}`} className="relative group">
              {/* Timeline Node Point */}
              <div
                className={`absolute -left-[1.85rem] top-1.5 w-4 h-4 rounded-full border-2 ${
                  item.confirmed
                    ? 'bg-emerald-500 border-slate-950 ring-4 ring-emerald-500/20'
                    : 'bg-amber-500 border-slate-950 ring-4 ring-amber-500/20'
                }`}
              />

              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 hover:border-slate-700 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-400 block">
                      {item.date}
                    </span>
                    <h4 className="text-sm font-bold text-slate-100 mt-0.5 leading-snug">
                      {serviceName}
                    </h4>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-black text-emerald-400 bg-emerald-950/60 border border-emerald-900/60 px-2 py-0.5 rounded">
                      {item.odometer}
                    </span>
                  </div>
                </div>

                {/* Center & Confirmed/Unconfirmed indicator */}
                <div className="mt-2.5 pt-2 border-t border-slate-900 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 truncate max-w-[190px]">
                    {item.center}
                  </span>

                  {item.confirmed ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{t.confirmedByCenter}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                      <AlertOctagon className="w-3 h-3" />
                      <span>{t.unconfirmedEntry}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
