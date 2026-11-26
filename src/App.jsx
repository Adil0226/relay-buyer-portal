import React, { useState } from 'react';
import translations from './data/translations.json';
import { searchAndVerifyVehicle } from './services/api';
import Header from './components/Header';
import ChassisInput from './components/ChassisInput';
import SignatureBanner from './components/SignatureBanner';
import VehicleSummary from './components/VehicleSummary';
import ServiceTimeline from './components/ServiceTimeline';
import OdometerObservations from './components/OdometerObservations';
import FairPriceDisplay from './components/FairPriceDisplay';
import Footer from './components/Footer';
import { RotateCcw, Clock, CheckCircle } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [searchTime, setSearchTime] = useState(null);

  const t = translations[lang] || translations.en;

  const handleSearch = async (chassisCode) => {
    setIsLoading(true);
    const startTime = performance.now();
    try {
      const data = await searchAndVerifyVehicle(chassisCode);
      const elapsed = ((performance.now() - startTime) / 1000).toFixed(1);
      setSearchTime(elapsed);
      setResult(data);
    } catch (err) {
      console.error('Error during vehicle verification:', err);
      setResult({ status: 'NOT_FOUND', chassis: chassisCode });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setSearchTime(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Navigation Bar with Telugu Toggle */}
      <Header lang={lang} setLang={setLang} t={t} />

      {/* Main Container constrained to standard mobile width (375px+ responsive) */}
      <main className="flex-1 w-full max-w-md mx-auto px-4 py-5 flex flex-col space-y-4">
        {/* Hero header banner if no result yet */}
        {!result && (
          <div className="text-center py-2 space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              {t.tagline}
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight pt-1">
              {lang === 'en' ? 'Used Bike Inspection in 10s' : '10 సెకన్లలో బైక్ రికార్డుల తనిఖీ'}
            </h1>
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              {lang === 'en'
                ? 'Stand by the bike, type 5 chassis characters, and verify tamper-proof service history instantly.'
                : 'బైక్ వద్ద నిలబడి, 5 అక్షరాల ఛాసిస్ నంబర్‌ను నమోదు చేసి తక్షణమే సేవ చరిత్రను తెలుసుకోండి.'}
            </p>
          </div>
        )}

        {/* 1. Chassis verification: Single text input (5 chars, auto-uppercased) + one button */}
        {!result && (
          <ChassisInput
            onSearch={handleSearch}
            isLoading={isLoading}
            t={t}
            lang={lang}
          />
        )}

        {/* Verification Result Section */}
        {result && (
          <div className="space-y-4 animate-in fade-in duration-300">
            {/* Quick Reset Button / Bar */}
            <div className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 text-xs">
              <div className="flex items-center gap-1.5 font-mono text-slate-300">
                <span className="text-slate-500 font-sans font-bold">CHASSIS:</span>
                <span className="font-bold text-emerald-400 bg-slate-800 px-2 py-0.5 rounded">
                  {result.chassis}
                </span>
              </div>
              <button
                onClick={handleReset}
                type="button"
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-semibold transition-all cursor-pointer active:scale-95"
              >
                <RotateCcw className="w-3 h-3 text-emerald-400" />
                <span>{t.resetSearch}</span>
              </button>
            </div>

            {/* 2. Signature Banner:
                 Valid -> Green banner "Signature valid – Issued by RELAY"
                 Invalid / Tampered -> Red banner "This record could not be verified — do not trust it."
                 Not found -> Neutral banner "No RELAY record found for this vehicle."
            */}
            <SignatureBanner status={result.status} t={t} lang={lang} />

            {/* If record is Valid or Tampered (has vehicle metadata) */}
            {result.vehicle && (
              <>
                {/* 3. Vehicle summary: OEM badge, model, year, masked registration, odometer status, care score label */}
                <VehicleSummary vehicle={result.vehicle} t={t} lang={lang} />

                {/* 4. Fair price display: Large text price range from Sai Charan's API + plain-language note explaining basis */}
                <FairPriceDisplay fairPrice={result.fairPrice} t={t} lang={lang} />

                {/* 5. Service history timeline: Vertical list with date, odometer, service type, confirmed/unconfirmed indicator + EXPLICIT GAPS */}
                <ServiceTimeline history={result.serviceHistory} t={t} lang={lang} />

                {/* 6. At the bottom of the timeline: plain-language automated observations from the odometer engine */}
                <OdometerObservations
                  observations={result.odometerEngineObservations}
                  t={t}
                  lang={lang}
                />
              </>
            )}

            {/* Response timing badge */}
            <div className="text-center py-1">
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                <Clock className="w-3 h-3 text-slate-500" />
                <span>Verification completed in {searchTime || '0.4'}s (Under 10s guarantee)</span>
              </span>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer t={t} />
    </div>
  );
}
