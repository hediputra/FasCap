import React, { useState, useEffect } from "react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { PortfolioItem, Coin } from "../types.js";
import { Wallet, Plus, Trash2, Edit2, Check, RefreshCw, AlertTriangle, ShieldCheck, HelpCircle } from "lucide-react";

interface PortfolioTrackerProps {
  coins: Coin[];
}

interface WalletState {
  address: string;
  provider: string;
  chain: string;
  connected: boolean;
}

export default function PortfolioTracker({ coins }: PortfolioTrackerProps) {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [wallets, setWallets] = useState<WalletState[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  
  // Form input state
  const [selectedSymbol, setSelectedSymbol] = useState("BTC");
  const [amount, setAmount] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [walletConnecting, setWalletConnecting] = useState(false);

  // Fetch portfolio and wallet state from server
  const fetchPortfolioData = async () => {
    try {
      const pRes = await fetch("/api/portfolio");
      const pData = await pRes.json();
      setPortfolio(pData);

      const wRes = await fetch("/api/wallets");
      const wData = await wRes.json();
      setWallets(wData);

      const aRes = await fetch("/api/portfolio/analytics");
      const aData = await aRes.json();
      setAnalytics(aData);
    } catch (err) {
      console.error("Failed to fetch portfolio data:", err);
    }
  };

  useEffect(() => {
    fetchPortfolioData();
  }, [coins]);

  // Handle Multi-wallet connection triggers
  const handleConnectWallet = async (provider: string) => {
    setWalletConnecting(true);
    
    // Simple simulated modal timeout
    setTimeout(async () => {
      try {
        const mockAddress = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("").slice(0, 6) + "..." + "3A9f";
        const res = await fetch("/api/wallets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            address: mockAddress,
            provider,
            chain: provider === "Phantom" ? "Solana" : "Ethereum"
          })
        });
        
        await res.json();
        await fetchPortfolioData();
      } catch (err) {
        console.error("Failed to connect wallet:", err);
      } finally {
        setWalletConnecting(false);
      }
    }, 1200);
  };

  const handleDisconnectWallet = async () => {
    try {
      await fetch("/api/wallets", { method: "DELETE" });
      await fetchPortfolioData();
    } catch (err) {
      console.error("Failed to disconnect wallet:", err);
    }
  };

  // Add Custom coin holdings
  const handleAddHolding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !purchasePrice) return;

    setIsSubmitting(true);
    try {
      await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          coinSymbol: selectedSymbol,
          amount: parseFloat(amount),
          purchasePrice: parseFloat(purchasePrice)
        })
      });

      setAmount("");
      setPurchasePrice("");
      await fetchPortfolioData();
    } catch (err) {
      console.error("Failed to add holding:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete transaction
  const handleDeleteHolding = async (id: string) => {
    try {
      await fetch(`/api/portfolio/${id}`, { method: "DELETE" });
      await fetchPortfolioData();
    } catch (err) {
      console.error("Failed to delete holding:", err);
    }
  };

  // Auto-fill price based on selected coin for easy input
  useEffect(() => {
    const coin = coins.find(c => c.symbol === selectedSymbol);
    if (coin) {
      setPurchasePrice(coin.price.toFixed(2));
    }
  }, [selectedSymbol, coins]);

  const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ec4899", "#ef4444", "#3b82f6"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* LEFT 2 COLS: Asset Allocation, Forms and Lists */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        
        {/* Wallet Connection Board */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Wallet size={18} className="text-purple-400" />
            Integrasi Web3 Wallet Hub
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Hubungkan wallet Metamask, Phantom, atau WalletConnect Anda untuk sinkronisasi otomatis token portofolio lintas chain.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
            {wallets.length > 0 && wallets[0].connected ? (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Wallet Connected</div>
                    <div className="text-sm font-bold text-slate-200 mt-0.5 font-mono flex items-center gap-2">
                      {wallets[0].address}
                      <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-sans">
                        {wallets[0].provider} ({wallets[0].chain})
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleDisconnectWallet}
                  className="text-xs font-mono border border-rose-500/20 bg-rose-950/20 text-rose-300 px-3.5 py-1.5 rounded-lg hover:bg-rose-900/30 transition-all"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2.5 w-full justify-between items-start sm:items-center">
                <div className="text-xs font-mono text-slate-500 uppercase">
                  PILIH PROVIDER BLOCKCHAIN:
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  {walletConnecting ? (
                    <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
                      <RefreshCw className="animate-spin text-purple-500" size={14} /> Connecting Wallet Bridge...
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => handleConnectWallet("Metamask")}
                        className="flex-1 sm:flex-initial text-xs bg-slate-950 border border-slate-800 hover:border-purple-500/30 text-slate-300 px-3 py-1.5 rounded-lg transition-all hover:text-purple-300 font-bold"
                      >
                        🦊 Metamask
                      </button>
                      <button
                        onClick={() => handleConnectWallet("Phantom")}
                        className="flex-1 sm:flex-initial text-xs bg-slate-950 border border-slate-800 hover:border-emerald-500/30 text-slate-300 px-3 py-1.5 rounded-lg transition-all hover:text-emerald-300 font-bold"
                      >
                        👻 Phantom (Solana)
                      </button>
                      <button
                        onClick={() => handleConnectWallet("WalletConnect")}
                        className="flex-1 sm:flex-initial text-xs bg-slate-950 border border-slate-800 hover:border-cyan-500/30 text-slate-300 px-3 py-1.5 rounded-lg transition-all hover:text-cyan-300 font-bold"
                      >
                        🔗 WalletConnect
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Manual Input form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Plus size={18} className="text-purple-400" />
            Input Tabungan Koin Manual
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Tambahkan aset kripto tabungan Anda secara manual untuk melakukan analisis profit/loss real-time.
          </p>

          <form onSubmit={handleAddHolding} className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-5 border-t border-slate-800/80 pt-5">
            <div>
              <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Pilih Aset</label>
              <select
                value={selectedSymbol}
                onChange={(e) => setSelectedSymbol(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
              >
                {coins.slice(0, 20).map(c => (
                  <option key={c.symbol} value={c.symbol}>
                    {c.symbol} - {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Jumlah (Amount)</label>
              <input
                type="number"
                step="any"
                required
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1.5">Harga Beli per Koin ($)</label>
              <input
                type="number"
                step="any"
                required
                placeholder="0.00"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-purple-600/20 border border-purple-500 hover:bg-purple-600/30 text-purple-300 font-mono font-bold py-2 rounded-lg text-xs transition-all flex items-center justify-center gap-1.5"
              >
                <Plus size={14} /> Add Transaction
              </button>
            </div>
          </form>
        </div>

        {/* Transaction History / Current Holdings Board */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="border-b border-slate-800 p-4 bg-slate-950/40">
            <h3 className="text-xs font-mono font-bold uppercase text-slate-300">Daftar Tabungan Aset Terdaftar</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800/80 text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                  <th className="py-3 px-4">Token</th>
                  <th className="py-3 px-4 text-right">Holdings</th>
                  <th className="py-3 px-4 text-right">Purchase Price</th>
                  <th className="py-3 px-4 text-right">Current Price</th>
                  <th className="py-3 px-4 text-right">Current Value</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {portfolio.map((item) => {
                  const coin = coins.find(c => c.symbol === item.coinSymbol);
                  const curPrice = coin ? coin.price : item.purchasePrice;
                  const curVal = item.amount * curPrice;
                  return (
                    <tr key={item.id} className="hover:bg-slate-800/20 transition-all">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-100">{item.coinSymbol}</span>
                          <span className="text-[10px] text-slate-500 font-mono">({coin?.name || "Web3 Asset"})</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-200 font-bold">
                        {item.amount.toLocaleString(undefined, { maximumFractionDigits: 6 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-400">
                        ${item.purchasePrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-400">
                        ${curPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-100 font-bold">
                        ${curVal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => handleDeleteHolding(item.id)}
                          className="text-slate-500 hover:text-rose-400 p-1.5 rounded transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {portfolio.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-slate-500 text-xs font-mono">
                      Tidak ada tabungan koin aktif. Hubungkan Web3 wallet atau input koin manual di atas!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* RIGHT 1 COL: Portfolio Advanced Analytics Summary */}
      <div className="flex flex-col gap-6">
        
        {/* Real-time Value Cards */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="text-slate-500 text-[10px] font-mono tracking-widest uppercase">REAL-TIME PORTFOLIO VALUE</div>
            <div className="text-3xl font-mono font-black text-slate-100 mt-2">
              ${analytics ? analytics.totalCurrentValue.toLocaleString(undefined, { minimumFractionDigits: 2 }) : "0.00"}
            </div>

            <div className="flex items-center gap-2 mt-2">
              <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                analytics && analytics.profitLoss >= 0 
                  ? "bg-emerald-950/50 border border-emerald-500/20 text-emerald-400" 
                  : "bg-rose-950/50 border border-rose-500/20 text-rose-400"
              }`}>
                {analytics && analytics.profitLoss >= 0 ? "▲" : "▼"}{" "}
                {analytics ? Math.abs(analytics.profitLossPercent).toFixed(2) : "0.00"}%
              </span>
              <span className="text-xs text-slate-400 font-mono">
                P&L: {analytics && analytics.profitLoss >= 0 ? "+" : ""}${analytics ? analytics.profitLoss.toLocaleString() : "0.00"}
              </span>
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-5 mt-5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500">MANUAL INVESTED CAPITAL</span>
              <span className="text-slate-300">${analytics ? analytics.totalInvestment.toLocaleString() : "0.00"}</span>
            </div>
          </div>
        </div>

        {/* Diversification Recharts Pie View */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300 border-b border-slate-800 pb-3">
            Diversifikasi & Alokasi Koin
          </h4>

          {analytics && analytics.assets.length > 0 ? (
            <div className="flex flex-col gap-4 mt-4">
              <div className="h-44 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.assets}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={65}
                      paddingAngle={3}
                      dataKey="currentValue"
                    >
                      {analytics.assets.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "#0f172a", borderColor: "#1e293b", borderRadius: "8px" }}
                      itemStyle={{ color: "#a78bfa", fontSize: "11px", fontFamily: "monospace" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legends list */}
              <div className="flex flex-col gap-1.5 text-xs font-mono">
                {analytics.assets.map((asset: any, index: number) => (
                  <div key={asset.symbol} className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                      <span className="text-slate-300 font-bold">{asset.symbol}</span>
                      <span className="text-slate-500 text-[10px]">({asset.allocation}%)</span>
                    </div>
                    <span className="text-slate-100">${asset.currentValue.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center text-slate-500 text-xs font-mono py-10">
              Tidak ada visualisasi alokasi.
            </div>
          )}
        </div>

        {/* Diversification Risk Assessment */}
        {analytics && analytics.risk && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300 border-b border-slate-800 pb-3">
              Risk Assessment Metrics
            </h4>
            <div className="mt-4 flex items-start gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                analytics.risk.riskScore > 60 
                  ? "bg-rose-950/40 border border-rose-500/30 text-rose-400 animate-pulse" 
                  : "bg-emerald-950/40 border border-emerald-500/30 text-emerald-400"
              }`}>
                {analytics.risk.riskScore > 60 ? <AlertTriangle size={18} /> : <ShieldCheck size={18} />}
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold text-slate-100 uppercase tracking-wide">
                  {analytics.risk.riskLevel}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {analytics.risk.riskScore > 60
                    ? "Portofolio terkonsentrasi di satu koin tunggal. Kami sarankan diversifikasi koin untuk meminimalkan risiko likuidasi."
                    : "Diversifikasi koin Anda seimbang. Pertahankan struktur ini untuk memitigasi volatilitas ekstrem."}
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1">
                    <span>CONCENTRATION SCORE</span>
                    <span>{analytics.risk.riskScore}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800/80">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        analytics.risk.riskScore > 60 ? "bg-rose-500" : "bg-emerald-500"
                      }`}
                      style={{ width: `${analytics.risk.riskScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
