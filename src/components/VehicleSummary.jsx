import React from 'react';
import { Award, Calendar, Hash, Gauge, HeartPulse, CheckCircle } from 'lucide-react';

export default function VehicleSummary({ vehicle, t, lang }) {
  if (!vehicle) return null;

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-800">
        <div>
          <span className="text-[11px] font-bold tracking-wider uppercase text-emerald-400">
            {t.vehicleSummary}
          </span>
          <h3 className="text-xl font-extrabold text-white tracking-tight mt-0.5">
            {vehicle.model}
          </h3>
        </div>
        {/* OEM Badge */}
        <div className="px-3 py-1 rounded-xl bg-slate-800 border border-slate-700 flex items-center gap-1.5 shadow-sm">
          <Award className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-black tracking-wide text-slate-200 uppercase">
            {vehicle.oem}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-3.5">
        {/* Manufacturing Year */}
        <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>{t.year}</span>
          </div>
          <div className="text-base font-bold text-slate-100 mt-0.5">
            {vehicle.year}
          </div>
        </div>

        {/* Masked Registration */}
        <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
            <Hash className="w-3.5 h-3.5 text-slate-500" />
            <span>{t.maskedReg}</span>
          </div>
          <div className="text-base font-mono font-bold text-slate-100 mt-0.5 tracking-wider">
            {vehicle.maskedRegistration}
          </div>
        </div>

        {/* Odometer Status */}
        <div className="col-span-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
              <Gauge className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.odometerStatus}</span>
            </div>
            <span className="text-xs font-mono font-extrabold text-emerald-400">
              {vehicle.currentOdometer}
            </span>
          </div>
          <div className="text-sm font-semibold text-slate-200 mt-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
            {vehicle.odometerStatus}
          </div>
        </div>

        {/* Care Score Label */}
        <div className="col-span-2 bg-gradient-to-r from-emerald-950/30 to-slate-950/60 p-3 rounded-xl border border-emerald-900/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <HeartPulse className="w-4 h-4 text-emerald-400" />
              <span>{t.careScore}</span>
            </div>
            <div className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              RELAY Index
            </div>
          </div>
          <div className="text-base font-black text-white mt-1">
            {vehicle.careScoreLabel}
          </div>
        </div>
      </div>
    </div>
  );
}
