import React, { useState, useEffect } from "react";
import { Coin, type AIRecommendation as AIRecommendationType } from "../types.js";
import { Brain, Sparkles, RefreshCw, CheckCircle, AlertTriangle, HelpCircle, Activity, ServerCrash } from "lucide-react";

interface AIRecommendationProps {
  coins: Coin[];
}

export default function AIRecommendation({ coins }: AIRecommendationProps) {
  const [selectedSymbol, setSelectedSymbol] = useState("BTC");
  const [recommendation, setRecommendation] = useState<AIRecommendationType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeCoin = coins.find((c) => c.symbol.toUpperCase() === selectedSymbol.toUpperCase());

  const generateAudit = async (symbol: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/ai/recommend/${symbol}`, {
        method: "POST",
      });
      if (!res.ok) {
        throw new Error("Gagal menghubungkan ke node AI. Silakan coba kembali.");
      }
      const data = await res.json();
      setRecommendation(data);
    } catch (err: any) {
      setError(err.message || "Failed to trigger audit.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (coins.length > 0) {
      generateAudit(selectedSymbol);
    }
  }, [selectedSymbol]);

  // Style helpers based on recommendation actions
  const getActionStyles = (action: string) => {
    if (action === "BUY") {
      return {
        bg: "bg-emerald-950/40 border-emerald-500/30 text-emerald-400",
        pill: "bg-emerald-500 text-slate-950",
        meter: "bg-emerald-500",
        glow: "shadow-emerald-500/10",
      };
    } else if (action === "SELL") {
      return {
        bg: "bg-rose-950/40 border-rose-500/30 text-rose-400",
        pill: "bg-rose-500 text-slate-950",
        meter: "bg-rose-500",
        glow: "shadow-rose-500/10",
      };
    } else {
      return {
        bg: "bg-amber-950/40 border-amber-500/30 text-amber-400",
        pill: "bg-amber-500 text-slate-950",
        meter: "bg-amber-500",
        glow: "shadow-amber-500/10",
      };
    }
  };

  const actionStyles = recommendation ? getActionStyles(recommendation.action) : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* LEFT 1 COL: Coin Selector and Technical Telemetry Display */}
      <div className="flex flex-col gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Brain size={18} className="text-purple-400" />
            Pilih Aset Audit AI
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Pilih token yang ingin diaudit secara teknikal dan fundamental menggunakan model Gemini-3.5-Flash.
          </p>

          <div className="mt-5">
            <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">CRYPTOCURRENCY SYMBOL</label>
            <select
              value={selectedSymbol}
              onChange={(e) => setSelectedSymbol(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-purple-500"
            >
              {coins.slice(0, 15).map((c) => (
                <option key={c.symbol} value={c.symbol}>
                  {c.symbol} - {c.name}
                </option>
              ))}
            </select>
          </div>

          {activeCoin && (
            <div className="mt-6 border-t border-slate-800/80 pt-5 space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">Live Price</span>
                <span className="text-slate-200 font-bold">${activeCoin.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">24h Volatility</span>
                <span className={`font-bold ${activeCoin.change24h >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                  {activeCoin.change24h}%
                </span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">Active Rsi (14)</span>
                <span className="text-slate-200 font-bold">{activeCoin.technicalData.rsi}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">MACD Convergence</span>
                <span className="text-slate-200 font-bold">{activeCoin.technicalData.macd}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">Support Block</span>
                <span className="text-slate-200 font-bold">${activeCoin.technicalData.support}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">Resistance Block</span>
                <span className="text-slate-200 font-bold">${activeCoin.technicalData.resistance}</span>
              </div>
            </div>
          )}
        </div>

        {/* Informative Help Guide Card */}
        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-3xl flex items-start gap-3">
          <Activity size={18} className="text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold text-slate-100 uppercase tracking-wide">Explainable AI Framework</span>
            <p className="text-[11px] text-slate-400 mt-1 line-height-relaxed">
              Analisis ini diproduksi dengan mengagregasi formula Stochastic RSI, moving average crossovers (MA50/MA200), likuidasi order book, whale exchange flow dan social momentum.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT 2 COLS: Audit Loading or Results */}
      <div className="lg:col-span-2 flex flex-col justify-between">
        {isLoading ? (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center h-full min-h-[350px] gap-4">
            <RefreshCw className="animate-spin text-purple-500" size={32} />
            <div className="text-center">
              <h4 className="text-slate-200 font-bold text-sm">Menghubungkan ke Gemini Neural Network...</h4>
              <p className="text-xs text-slate-500 mt-1 font-mono uppercase tracking-widest">
                Aggregating onchain transfers & fibonacci levels
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center h-full min-h-[350px] gap-4">
            <ServerCrash className="text-rose-500" size={36} />
            <div className="text-center max-w-sm">
              <h4 className="text-slate-200 font-bold text-sm">Gagal Melakukan Audit Teknikal</h4>
              <p className="text-xs text-slate-500 mt-2">
                {error}
              </p>
              <button
                onClick={() => generateAudit(selectedSymbol)}
                className="mt-4 bg-slate-950 hover:bg-slate-800 text-xs text-slate-300 font-mono px-4 py-2 rounded-lg border border-slate-800 transition-all"
              >
                Coba Sinkronisasi Ulang
              </button>
            </div>
          </div>
        ) : recommendation && actionStyles ? (
          <div className={`bg-slate-900 border rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-2xl transition-all ${actionStyles.bg} ${actionStyles.glow}`}>
            
            {/* Header decision */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
              <div className="flex items-center gap-4">
                <div className={`text-sm font-black tracking-widest px-4 py-2 rounded-xl font-mono uppercase ${actionStyles.pill}`}>
                  {recommendation.action}
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-100 flex items-center gap-1.5">
                    {activeCoin?.name} Recommendation Audit
                  </h3>
                  <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
                    <span>Model: gemini-3.5-flash</span>
                    <span>•</span>
                    <span className="font-mono">Ref: {recommendation.coinSymbol}/USD</span>
                  </div>
                </div>
              </div>

              {/* Confidence Score Gauge */}
              <div className="flex flex-col items-end">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">AI Confidence Score</div>
                <div className="text-2xl font-black font-mono mt-0.5 text-slate-100">
                  {recommendation.confidenceScore}%
                </div>
                <div className="w-28 bg-slate-950 h-1.5 rounded-full mt-1 overflow-hidden border border-slate-800/80">
                  <div className={`h-full rounded-full ${actionStyles.meter}`} style={{ width: `${recommendation.confidenceScore}%` }} />
                </div>
              </div>
            </div>

            {/* Key takeaway bullet points */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-1.5">
                <Sparkles size={12} className="text-purple-400" />
                Poin Kunci Analisis (Technical Reasoning)
              </h4>
              <ul className="space-y-3 text-xs md:text-sm text-slate-300">
                {recommendation.reasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-2.5 bg-slate-950/40 p-3 rounded-xl border border-slate-800/40">
                    <CheckCircle size={14} className="text-purple-500 shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Detailed explainable text */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 mb-3">
                Financial Reasoning Breakdown
              </h4>
              <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl text-xs md:text-sm text-slate-300 leading-relaxed font-sans">
                {recommendation.detailedAnalysis}
              </div>
            </div>

            {/* Sync Timestamp footer */}
            <div className="text-[10px] font-mono text-slate-500 text-right mt-2">
              AUDITED AT NODE TIMESTAMP: {new Date(recommendation.analyzedAt).toLocaleString()}
            </div>

          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center h-full min-h-[350px] text-slate-500 text-xs font-mono">
            Pilih aset di sebelah kiri untuk memulai audit intelijen AI.
          </div>
        )}
      </div>

    </div>
  );
}
