import React, { useState, useEffect } from "react";
import { Coin } from "../types.js";
import { Calculator, Award, ArrowUpRight, Shield, Layers, HelpCircle, Activity, Github, TrendingUp, RefreshCw, MessageSquare } from "lucide-react";

interface MarketIntelligenceProps {
  coins: Coin[];
}

interface WhaleTransfer {
  hash: string;
  coinSymbol: string;
  amount: number;
  usdValue: number;
  from: string;
  to: string;
  timestamp: string;
  type: "Inflow" | "Outflow" | "Inter-Wallet";
}

export default function MarketIntelligence({ coins }: MarketIntelligenceProps) {
  const [stakeAmount, setStakeAmount] = useState<string>("10");
  const [selectedStakeCoin, setSelectedStakeCoin] = useState<string>("ETH");
  const [customRsi, setCustomRsi] = useState<number>(14);
  const [customMacdFast, setCustomMacdFast] = useState<number>(12);
  const [customMacdSlow, setCustomMacdSlow] = useState<number>(26);
  
  // Simulated whale transaction log
  const [whaleAlerts, setWhaleAlerts] = useState<WhaleTransfer[]>([
    {
      hash: "0x3f1a...b98c",
      coinSymbol: "BTC",
      amount: 450,
      usdValue: 28900000,
      from: "Unknown Wallet (Whale)",
      to: "Binance Exchange",
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
      type: "Inflow"
    },
    {
      hash: "0x8e2c...d12a",
      coinSymbol: "ETH",
      amount: 3200,
      usdValue: 10920000,
      from: "Coinbase Exchange",
      to: "Cold Storage Ledger",
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
      type: "Outflow"
    },
    {
      hash: "0x5a1e...f52b",
      coinSymbol: "SOL",
      amount: 42500,
      usdValue: 6324000,
      from: "Unknown Wallet (Whale)",
      to: "Kraken Exchange",
      timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
      type: "Inflow"
    },
    {
      hash: "0x2d8f...a92c",
      coinSymbol: "NEAR",
      amount: 350000,
      usdValue: 2030000,
      from: "Binance Wallet",
      to: "Unknown Wallet (Whale)",
      timestamp: new Date(Date.now() - 55 * 60000).toISOString(),
      type: "Outflow"
    }
  ]);

  // Generate new simulated whale alerts periodically to keep it highly interactive!
  useEffect(() => {
    const symbols = ["BTC", "ETH", "SOL", "BNB", "AVAX", "LINK", "DOT"];
    const names = ["Bitcoin Wallet", "Ethereum Vault", "Solana Whale", "BNB Ledger", "Avalanche Trust", "Link Node", "Polkadot Nominee"];
    const exchanges = ["Binance Exchange", "Coinbase Exchange", "Kraken Exchange", "OKX Node", "Bybit Exchange"];

    const interval = setInterval(() => {
      const sym = symbols[Math.floor(Math.random() * symbols.length)];
      const amt = Math.floor(Math.random() * 25000 + 100);
      const isInf = Math.random() > 0.5;
      const type = isInf ? ("Inflow" as const) : ("Outflow" as const);
      
      const newAlert: WhaleTransfer = {
        hash: "0x" + Math.random().toString(16).substring(2, 6) + "..." + Math.random().toString(16).substring(2, 6),
        coinSymbol: sym,
        amount: amt,
        usdValue: amt * (sym === "BTC" ? 64000 : sym === "ETH" ? 3400 : sym === "BNB" ? 580 : 140),
        from: isInf ? "Unknown Wallet (Whale)" : exchanges[Math.floor(Math.random() * exchanges.length)],
        to: isInf ? exchanges[Math.floor(Math.random() * exchanges.length)] : "Cold Storage Ledger",
        timestamp: new Date().toISOString(),
        type
      };

      setWhaleAlerts(prev => {
        const next = [newAlert, ...prev];
        if (next.length > 8) next.pop();
        return next;
      });
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  // Staking reward calculators configurations
  const STAKING_YIELDS: { [sym: string]: { apy: number; lockDays: number } } = {
    ETH: { apy: 3.85, lockDays: 0 },
    SOL: { apy: 6.75, lockDays: 3 },
    AVAX: { apy: 7.20, lockDays: 14 },
    NEAR: { apy: 9.45, lockDays: 0 },
    DOT: { apy: 12.15, lockDays: 28 }
  };

  const calculateReward = () => {
    const amt = parseFloat(stakeAmount) || 0;
    const yieldConfig = STAKING_YIELDS[selectedStakeCoin] || { apy: 0, lockDays: 0 };
    const monthly = (amt * (yieldConfig.apy / 100)) / 12;
    const yearly = amt * (yieldConfig.apy / 100);
    return { monthly, yearly, lock: yieldConfig.lockDays };
  };

  const stakeResults = calculateReward();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* LEFT 1 COL: Web3 Staking and DeFi yield calculator */}
      <div className="flex flex-col gap-6">
        
        {/* Staking Calculator */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Calculator size={18} className="text-purple-400" />
            Staking Rewards Calculator
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Hitung perkiraan hasil staking yield tahunan dan bulanan Anda lintas smart contract Web3 utama.
          </p>

          <div className="mt-5 space-y-4 border-t border-slate-800/80 pt-5">
            <div>
              <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Asset Token</label>
              <select
                value={selectedStakeCoin}
                onChange={(e) => setSelectedStakeCoin(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
              >
                {Object.keys(STAKING_YIELDS).map(sym => (
                  <option key={sym} value={sym}>{sym} Staking Pools (APY: {STAKING_YIELDS[sym].apy}%)</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Jumlah Staking</label>
              <input
                type="number"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                placeholder="Jumlah Token..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>

            {/* Reward Summary */}
            <div className="bg-slate-950 border border-slate-800/60 p-4 rounded-xl space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">Estimasi Bulanan</span>
                <span className="text-emerald-400 font-bold">{stakeResults.monthly.toFixed(4)} {selectedStakeCoin}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-500">Estimasi Tahunan</span>
                <span className="text-emerald-400 font-bold">{stakeResults.yearly.toFixed(4)} {selectedStakeCoin}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono border-t border-slate-800 pt-2">
                <span className="text-slate-500">DEX Unbonding Lock</span>
                <span className="text-slate-300 font-bold">
                  {stakeResults.lock === 0 ? "Liquid (No lock)" : `${stakeResults.lock} Hari`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* DEX Aggregator price comparisons optimizer */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Layers size={18} className="text-cyan-400" />
            DEX Yield Farming Optimizer
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Bandingkan liquid pools dan DEX aggregators terbesar untuk optimalisasi yield harian Anda.
          </p>

          <div className="mt-5 space-y-3.5 border-t border-slate-800/80 pt-5">
            <div className="flex items-center justify-between text-xs bg-slate-950/80 border border-slate-800 p-2.5 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="text-lg">🦄</span>
                <span className="text-slate-200 font-bold">Uniswap V3 (Arbitrum)</span>
              </div>
              <span className="text-emerald-400 font-mono font-bold">APY: 14.85%</span>
            </div>

            <div className="flex items-center justify-between text-xs bg-slate-950/80 border border-slate-800 p-2.5 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="text-lg">🥞</span>
                <span className="text-slate-200 font-bold">PancakeSwap V3 (BSC)</span>
              </div>
              <span className="text-emerald-400 font-mono font-bold">APY: 11.42%</span>
            </div>

            <div className="flex items-center justify-between text-xs bg-slate-950/80 border border-slate-800 p-2.5 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="text-lg">🪐</span>
                <span className="text-slate-200 font-bold">Jupiter Orca (Solana)</span>
              </div>
              <span className="text-emerald-400 font-mono font-bold">APY: 18.90%</span>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT 2 COLS: Live Whale Transaction dashboard and Custom indicator builder */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        
        {/* Whale Alert Alerts dashboard */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex-1 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-slate-800/80 pb-4">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                </span>
                On-Chain Whale Movement Alerts
              </h3>
              <span className="text-[10px] font-mono bg-slate-800 border border-slate-700 text-slate-400 px-2 py-0.5 rounded uppercase">
                24h Net Inflows: -$45.8M (Bullish Outflow)
              </span>
            </div>

            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                    <th className="py-2">Hash</th>
                    <th className="py-2">Asset</th>
                    <th className="py-2 text-right">Amount</th>
                    <th className="py-2 text-right">USD Value</th>
                    <th className="py-2 pl-4">Direction</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40 text-xs font-mono">
                  {whaleAlerts.map((w, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/10 transition-colors">
                      <td className="py-3 text-slate-500">{w.hash}</td>
                      <td className="py-3 font-bold text-slate-200">{w.coinSymbol}</td>
                      <td className="py-3 text-right text-slate-300">{w.amount.toLocaleString()}</td>
                      <td className="py-3 text-right text-slate-100 font-bold">${w.usdValue.toLocaleString()}</td>
                      <td className="py-3 pl-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          w.type === "Inflow" 
                            ? "bg-rose-950/40 border border-rose-500/20 text-rose-400" 
                            : "bg-emerald-950/40 border border-emerald-500/20 text-emerald-400"
                        }`}>
                          {w.type === "Inflow" ? "➔ Deposit Exchange" : "➔ Cold Outflow"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Custom technical indicator builders / Social mentions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Custom builder */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-800 pb-3">
              Technical Indicator Sandbox
            </h4>
            
            <div className="space-y-3.5 text-xs font-mono">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">RSI Period:</span>
                <input
                  type="number"
                  value={customRsi}
                  onChange={(e) => setCustomRsi(parseInt(e.target.value) || 14)}
                  className="w-14 bg-slate-950 border border-slate-800 text-center rounded p-1 text-slate-200"
                />
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500">MACD Fast Length:</span>
                <input
                  type="number"
                  value={customMacdFast}
                  onChange={(e) => setCustomMacdFast(parseInt(e.target.value) || 12)}
                  className="w-14 bg-slate-950 border border-slate-800 text-center rounded p-1 text-slate-200"
                />
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500">MACD Slow Length:</span>
                <input
                  type="number"
                  value={customMacdSlow}
                  onChange={(e) => setCustomMacdSlow(parseInt(e.target.value) || 26)}
                  className="w-14 bg-slate-950 border border-slate-800 text-center rounded p-1 text-slate-200"
                />
              </div>

              <button className="w-full bg-slate-950 hover:bg-slate-850 py-2 rounded-xl text-slate-300 font-bold border border-slate-800 transition-all mt-4 text-xs">
                Apply Custom Indicators Parameters
              </button>
            </div>
          </div>

          {/* Social indexes metrics */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-800 pb-3">
              Web3 Developer & Social Indexes
            </h4>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <Github size={14} className="text-slate-400" />
                  <span>Dev Commits Activity (Weekly)</span>
                </div>
                <span className="font-mono font-bold text-slate-100">+2,415 Commits</span>
              </div>

              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <TrendingUp size={14} className="text-slate-400" />
                  <span>X/Twitter Hype Sentiment</span>
                </div>
                <span className="font-mono font-bold text-emerald-400">Extreme Greed (+0.75)</span>
              </div>

              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <MessageSquare size={14} className="text-slate-400" />
                  <span>Reddit CryptoMentions Index</span>
                </div>
                <span className="font-mono font-bold text-slate-100">82,450 Mentions/hr</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
