import React from 'react';
import { Cpu, CheckCheck, AlertTriangle } from 'lucide-react';

export default function OdometerObservations({ observations, t, lang }) {
  if (!observations || observations.length === 0) return null;

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-slate-800">
        <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <Cpu className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-extrabold text-white tracking-tight">
            {t.odometerObservationsTitle}
          </h3>
          <p className="text-[11px] text-slate-400 font-medium">
            {t.odometerObservationsSubtitle}
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {observations.map((obs, idx) => {
          const text = lang === 'te' && obs.te ? obs.te : obs.en || obs;
          const isWarning =
            typeof text === 'string' &&
            (text.toLowerCase().includes('critical') ||
              text.toLowerCase().includes('rollback') ||
              text.toLowerCase().includes('హెచ్చరిక') ||
              text.toLowerCase().includes('తాత్కాలిక'));

          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                isWarning
                  ? 'bg-rose-950/40 border-rose-800/60 text-rose-200'
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-300'
              }`}
            >
              {isWarning ? (
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              ) : (
                <CheckCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              )}
              <span className="font-medium">{text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
