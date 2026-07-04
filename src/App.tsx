import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import ParticleBackground from "./components/ParticleBackground.js";
import Globe3D from "./components/Globe3D.js";
import Heatmap3D from "./components/Heatmap3D.js";
import Waves3D from "./components/Waves3D.js";
import MarketTable from "./components/MarketTable.js";
import PortfolioTracker from "./components/PortfolioTracker.js";
import AIRecommendation from "./components/AIRecommendation.js";
import NewsFeed from "./components/NewsFeed.js";
import MarketIntelligence from "./components/MarketIntelligence.js";
import FasEcosystemHub from "./components/FasEcosystemHub.js";
import { Coin } from "./types.js";
import { 
  Globe, 
  TrendingUp, 
  Wallet, 
  Brain, 
  Newspaper, 
  Layers, 
  Cpu, 
  Clock, 
  Activity, 
  RefreshCw, 
  Terminal, 
  ArrowUpRight,
  Coins
} from "lucide-react";

// High-quality static fallback coins to keep UI loaded on transient NetworkError
const FALLBACK_COINS: Coin[] = [
  {
    id: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    price: 64250.75,
    marketCap: 1265000000000,
    volume24h: 28450000000,
    circulatingSupply: 19685000,
    maxSupply: 21000000,
    change1h: 0.15,
    change24h: 2.45,
    change7d: 5.82,
    rank: 1,
    listedAt: "2009-01-03T00:00:00Z",
    categories: ["Layer 1", "POW", "Store of Value"],
    technicalData: {
      rsi: 62.4,
      macd: 342.15,
      ma50: 62800,
      ma200: 59400,
      bollingerUpper: 65800,
      bollingerLower: 59200,
      support: 61500,
      resistance: 65200,
      fibonacciLevels: { "0.236": 63800, "0.382": 62900, "0.5": 62200, "0.618": 61500 }
    },
    onChainData: { exchangeFlow: -1250, activeAddresses: 928400, whaleTransactions: 58 },
    socialData: { twitterSentiment: 0.65, redditMentions: 12450, githubCommits: 312, communityGrowth: 4.8 }
  },
  {
    id: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    price: 3412.50,
    marketCap: 409500000000,
    volume24h: 15120000000,
    circulatingSupply: 120110000,
    maxSupply: -1,
    change1h: -0.21,
    change24h: 1.88,
    change7d: 4.12,
    rank: 2,
    listedAt: "2015-07-30T00:00:00Z",
    categories: ["Layer 1", "POS", "Smart Contracts", "DeFi"],
    technicalData: {
      rsi: 58.9,
      macd: 18.4,
      ma50: 3310,
      ma200: 3120,
      bollingerUpper: 3520,
      bollingerLower: 3180,
      support: 3250,
      resistance: 3480,
      fibonacciLevels: { "0.236": 3390, "0.382": 3340, "0.5": 3300, "0.618": 3260 }
    },
    onChainData: { exchangeFlow: -3800, activeAddresses: 612500, whaleTransactions: 42 },
    socialData: { twitterSentiment: 0.48, redditMentions: 8120, githubCommits: 584, communityGrowth: 3.5 }
  },
  {
    id: "solana",
    symbol: "SOL",
    name: "Solana",
    price: 148.80,
    marketCap: 69200000000,
    volume24h: 3850000000,
    circulatingSupply: 464800000,
    maxSupply: -1,
    change1h: 0.82,
    change24h: 6.75,
    change7d: 14.50,
    rank: 3,
    listedAt: "2020-03-16T00:00:00Z",
    categories: ["Layer 1", "POS", "DeFi", "High Speed"],
    technicalData: {
      rsi: 71.2,
      macd: 4.82,
      ma50: 138.5,
      ma200: 122.1,
      bollingerUpper: 152.0,
      bollingerLower: 124.0,
      support: 135.0,
      resistance: 150.0,
      fibonacciLevels: { "0.236": 144.5, "0.382": 141.0, "0.5": 138.0, "0.618": 135.2 }
    },
    onChainData: { exchangeFlow: 150, activeAddresses: 1245000, whaleTransactions: 31 },
    socialData: { twitterSentiment: 0.78, redditMentions: 5940, githubCommits: 188, communityGrowth: 9.4 }
  },
  {
    id: "binancecoin",
    symbol: "BNB",
    name: "BNB",
    price: 582.40,
    marketCap: 86100000000,
    volume24h: 1250000000,
    circulatingSupply: 147500000,
    maxSupply: 200000000,
    change1h: 0.04,
    change24h: -0.45,
    change7d: 1.15,
    rank: 4,
    listedAt: "2017-07-25T00:00:00Z",
    categories: ["Layer 1", "Exchange Token", "POS"],
    technicalData: {
      rsi: 48.5,
      macd: -1.2,
      ma50: 591.2,
      ma200: 554.0,
      bollingerUpper: 610.0,
      bollingerLower: 562.0,
      support: 565.0,
      resistance: 595.0,
      fibonacciLevels: { "0.236": 584.0, "0.382": 580.0, "0.5": 575.0, "0.618": 570.0 }
    },
    onChainData: { exchangeFlow: 240, activeAddresses: 382000, whaleTransactions: 15 },
    socialData: { twitterSentiment: 0.35, redditMentions: 1820, githubCommits: 92, communityGrowth: 1.2 }
  },
  {
    id: "ripple",
    symbol: "XRP",
    name: "XRP",
    price: 0.585,
    marketCap: 32500000000,
    volume24h: 980000000,
    circulatingSupply: 55600000000,
    maxSupply: 100000000000,
    change1h: -0.11,
    change24h: -1.25,
    change7d: -2.85,
    rank: 5,
    listedAt: "2013-08-04T00:00:00Z",
    categories: ["Layer 1", "Payments", "Enterprise"],
    technicalData: {
      rsi: 41.2,
      macd: -0.015,
      ma50: 0.612,
      ma200: 0.582,
      bollingerUpper: 0.635,
      bollingerLower: 0.565,
      support: 0.560,
      resistance: 0.605,
      fibonacciLevels: { "0.236": 0.582, "0.382": 0.575, "0.5": 0.570, "0.618": 0.564 }
    },
    onChainData: { exchangeFlow: 1450, activeAddresses: 142000, whaleTransactions: 28 },
    socialData: { twitterSentiment: 0.22, redditMentions: 3450, githubCommits: 45, communityGrowth: -0.5 }
  },
  {
    id: "cardano",
    symbol: "ADA",
    name: "Cardano",
    price: 0.382,
    marketCap: 13600000000,
    volume24h: 340000000,
    circulatingSupply: 35600000000,
    maxSupply: 45000000000,
    change1h: 0.05,
    change24h: 0.85,
    change7d: -1.12,
    rank: 6,
    listedAt: "2017-10-01T00:00:00Z",
    categories: ["Layer 1", "POS", "Peer Reviewed"],
    technicalData: {
      rsi: 45.8,
      macd: -0.005,
      ma50: 0.395,
      ma200: 0.412,
      bollingerUpper: 0.418,
      bollingerLower: 0.372,
      support: 0.370,
      resistance: 0.398,
      fibonacciLevels: { "0.236": 0.385, "0.382": 0.380, "0.5": 0.375, "0.618": 0.371 }
    },
    onChainData: { exchangeFlow: -110, activeAddresses: 82000, whaleTransactions: 8 },
    socialData: { twitterSentiment: 0.28, redditMentions: 2150, githubCommits: 295, communityGrowth: 0.6 }
  },
  {
    id: "dogecoin",
    symbol: "DOGE",
    name: "Dogecoin",
    price: 0.124,
    marketCap: 18100000000,
    volume24h: 1840000000,
    circulatingSupply: 145200000000,
    maxSupply: -1,
    change1h: 0.35,
    change24h: 4.15,
    change7d: 8.92,
    rank: 7,
    listedAt: "2013-12-06T00:00:00Z",
    categories: ["Meme Token", "POW", "Layer 1"],
    technicalData: {
      rsi: 65.4,
      macd: 0.004,
      ma50: 0.118,
      ma200: 0.105,
      bollingerUpper: 0.132,
      bollingerLower: 0.102,
      support: 0.115,
      resistance: 0.128,
      fibonacciLevels: { "0.236": 0.122, "0.382": 0.118, "0.5": 0.114, "0.618": 0.110 }
    },
    onChainData: { exchangeFlow: -850, activeAddresses: 284000, whaleTransactions: 22 },
    socialData: { twitterSentiment: 0.72, redditMentions: 7450, githubCommits: 12, communityGrowth: 6.2 }
  },
  {
    id: "chainlink",
    symbol: "LINK",
    name: "Chainlink",
    price: 13.85,
    marketCap: 8100000000,
    volume24h: 412000000,
    circulatingSupply: 587000000,
    maxSupply: 1000000000,
    change1h: 0.18,
    change24h: 1.45,
    change7d: 3.80,
    rank: 8,
    listedAt: "2017-09-19T00:00:00Z",
    categories: ["Oracle", "DeFi", "Smart Contracts"],
    technicalData: {
      rsi: 54.2,
      macd: 0.12,
      ma50: 13.4,
      ma200: 12.8,
      bollingerUpper: 14.5,
      bollingerLower: 12.5,
      support: 13.1,
      resistance: 14.2,
      fibonacciLevels: { "0.236": 13.7, "0.382": 13.5, "0.5": 13.3, "0.618": 13.1 }
    },
    onChainData: { exchangeFlow: -340, activeAddresses: 41000, whaleTransactions: 19 },
    socialData: { twitterSentiment: 0.45, redditMentions: 1920, githubCommits: 412, communityGrowth: 2.1 }
  }
];

export default function App() {
  const [coins, setCoins] = useState<Coin[]>(FALLBACK_COINS);
  const [activeTab, setActiveTab] = useState<"3d" | "market" | "onchain" | "portfolio" | "ai" | "news" | "fas">("3d");
  const [selected3DMode, setSelected3DMode] = useState<"globe" | "heatmap" | "waves">("globe");
  const [isLoading, setIsLoading] = useState(true);
  const [utcTime, setUtcTime] = useState("");

  // Sync current UTC clock to display real-time global consensus time
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setUtcTime(d.toUTCString());
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch initial market data with automatic retries and fallback
  const fetchMarketData = async () => {
    setIsLoading(true);
    const maxRetries = 3;
    let attempt = 0;
    let success = false;
    
    while (attempt < maxRetries && !success) {
      try {
        const res = await fetch("/api/market/coins");
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setCoins(data);
          success = true;
        } else {
          throw new Error("Invalid coins data format");
        }
      } catch (err) {
        attempt++;
        console.warn(`Attempt ${attempt} to fetch market coins failed:`, err);
        if (attempt < maxRetries) {
          // Wait before retrying (exponential backoff)
          await new Promise((resolve) => setTimeout(resolve, attempt * 800));
        } else {
          console.error("Failed to load market coins after maximum retries. Keeping current data.", err);
          // Ensure we have fallback coins loaded
          setCoins(prev => prev.length > 0 ? prev : FALLBACK_COINS);
        }
      }
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchMarketData();
    // Auto refresh every 30 seconds
    const interval = setInterval(fetchMarketData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#02020a] cyber-grid text-slate-100 flex flex-col font-sans selection:bg-purple-500/30 selection:text-purple-300 relative overflow-hidden">
      
      {/* Dynamic Particle Background System */}
      <ParticleBackground />
      
      {/* GLOBAL TELEMETRY BAR & BRAND HEADER */}
      <header className="relative z-10 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 px-4 lg:px-8 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        {/* Branding & Subtitle */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-slate-100 shadow-lg shadow-purple-500/20">
            <Cpu size={22} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-display font-black tracking-tight text-slate-100">FasCap</h1>
              <span className="text-[10px] font-mono font-bold bg-indigo-950 text-indigo-300 border border-indigo-500/20 px-1.5 py-0.5 rounded">
                PLATFORM WEB3 v3.0
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest mt-0.5">
              For And Seek Capitalization • 3D Crypto Market Intelligence
            </p>
          </div>
        </div>

        {/* Live Network Indicators */}
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap w-full sm:w-auto">
          
          <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 px-3 py-1.5 rounded-lg text-xs font-mono">
            <Activity size={12} className="text-emerald-400 animate-pulse" />
            <span className="text-slate-400">NEURAL NODE:</span>
            <span className="text-emerald-400 font-bold uppercase animate-pulse">Online</span>
          </div>

          <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 px-3 py-1.5 rounded-lg text-xs font-mono hidden md:flex">
            <Clock size={12} className="text-purple-400" />
            <span className="text-slate-400">CONSENSUS UTC:</span>
            <span className="text-purple-300 font-bold">{utcTime}</span>
          </div>

          <button
            onClick={fetchMarketData}
            className="ml-auto sm:ml-0 bg-slate-900 hover:bg-slate-850 text-slate-300 px-4 py-2 rounded-xl border border-slate-800 transition-all flex items-center gap-2 text-xs font-mono font-bold neon-btn-glow"
          >
            <RefreshCw size={12} className={isLoading ? "animate-spin text-purple-400" : "text-slate-400"} />
            Sync Price
          </button>
        </div>

      </header>

      {/* WORKSPACE NAVIGATION WORKSPACE */}
      <nav className="relative z-10 bg-slate-950/40 border-b border-slate-900 px-4 lg:px-8 py-3 flex items-center gap-1 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab("3d")}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border shrink-0 neon-btn-glow ${
            activeTab === "3d"
              ? "border-purple-500/30 text-purple-300 shadow-md shadow-purple-500/5"
              : "border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-900/60"
          }`}
        >
          {activeTab === "3d" && (
            <motion.span
              layoutId="activeTabBackground"
              className="absolute inset-0 bg-gradient-to-tr from-purple-600/15 to-cyan-500/15 border-b-2 border-purple-500 rounded-xl"
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            <Globe size={14} />
            3D Sandboxes
          </span>
        </button>

        <button
          onClick={() => setActiveTab("market")}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border shrink-0 neon-btn-glow ${
            activeTab === "market"
              ? "border-purple-500/30 text-purple-300 shadow-md shadow-purple-500/5"
              : "border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-900/60"
          }`}
        >
          {activeTab === "market" && (
            <motion.span
              layoutId="activeTabBackground"
              className="absolute inset-0 bg-gradient-to-tr from-purple-600/15 to-cyan-500/15 border-b-2 border-purple-500 rounded-xl"
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            <TrendingUp size={14} />
            Spot Market Spotlights
          </span>
        </button>

        <button
          onClick={() => setActiveTab("onchain")}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border shrink-0 neon-btn-glow ${
            activeTab === "onchain"
              ? "border-purple-500/30 text-purple-300 shadow-md shadow-purple-500/5"
              : "border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-900/60"
          }`}
        >
          {activeTab === "onchain" && (
            <motion.span
              layoutId="activeTabBackground"
              className="absolute inset-0 bg-gradient-to-tr from-purple-600/15 to-cyan-500/15 border-b-2 border-purple-500 rounded-xl"
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            <Layers size={14} />
            Advanced Indicators
          </span>
        </button>

        <button
          onClick={() => setActiveTab("portfolio")}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border shrink-0 neon-btn-glow ${
            activeTab === "portfolio"
              ? "border-purple-500/30 text-purple-300 shadow-md shadow-purple-500/5"
              : "border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-900/60"
          }`}
        >
          {activeTab === "portfolio" && (
            <motion.span
              layoutId="activeTabBackground"
              className="absolute inset-0 bg-gradient-to-tr from-purple-600/15 to-cyan-500/15 border-b-2 border-purple-500 rounded-xl"
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            <Wallet size={14} />
            Smart Portfolios
          </span>
        </button>

        <button
          onClick={() => setActiveTab("ai")}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border shrink-0 neon-btn-glow ${
            activeTab === "ai"
              ? "border-purple-500/30 text-purple-300 shadow-md shadow-purple-500/5"
              : "border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-900/60"
          }`}
        >
          {activeTab === "ai" && (
            <motion.span
              layoutId="activeTabBackground"
              className="absolute inset-0 bg-gradient-to-tr from-purple-600/15 to-cyan-500/15 border-b-2 border-purple-500 rounded-xl"
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            <Brain size={14} />
            AI Neural Audits
          </span>
        </button>

        <button
          onClick={() => setActiveTab("news")}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border shrink-0 neon-btn-glow ${
            activeTab === "news"
              ? "border-purple-500/30 text-purple-300 shadow-md shadow-purple-500/5"
              : "border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-900/60"
          }`}
        >
          {activeTab === "news" && (
            <motion.span
              layoutId="activeTabBackground"
              className="absolute inset-0 bg-gradient-to-tr from-purple-600/15 to-cyan-500/15 border-b-2 border-purple-500 rounded-xl"
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            <Newspaper size={14} />
            Intelligent Feed
          </span>
        </button>

        <button
          onClick={() => setActiveTab("fas")}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border shrink-0 neon-btn-glow ${
            activeTab === "fas"
              ? "border-purple-500/30 text-purple-300 shadow-md shadow-purple-500/5"
              : "border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-900/60"
          }`}
        >
          {activeTab === "fas" && (
            <motion.span
              layoutId="activeTabBackground"
              className="absolute inset-0 bg-gradient-to-tr from-purple-600/15 to-cyan-500/15 border-b-2 border-purple-500 rounded-xl"
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            <Coins size={14} />
            FAS Ecosystem
          </span>
        </button>
      </nav>

      {/* CORE ACTIVE VIEWPORT CANVAS */}
      <main className="relative z-10 flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="space-y-8"
          >
            
            {/* TAB 1: 3D Visualization Sandboxes */}
            {activeTab === "3d" && (
              <div className="space-y-6">
                
                {/* 3D Selectors Submenu */}
                <div className="flex items-center justify-between border-b border-slate-900 pb-4">
                  <div>
                    <h2 className="text-xl font-display font-black text-slate-100 flex items-center gap-2">
                      <Globe size={20} className="text-purple-400" />
                      Interactive 3D Dashboard
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Render real-time cryptocurrency values on advanced immersive Three.js spatial viewports.
                    </p>
                  </div>

                  <div className="flex gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl">
                    <button
                      onClick={() => setSelected3DMode("globe")}
                      className={`text-xs font-mono font-bold px-3 py-1.5 rounded-lg transition-all neon-btn-glow ${
                        selected3DMode === "globe"
                          ? "bg-purple-600/20 border border-purple-500/20 text-purple-300"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      3D Globe
                    </button>
                    <button
                      onClick={() => setSelected3DMode("heatmap")}
                      className={`text-xs font-mono font-bold px-3 py-1.5 rounded-lg transition-all neon-btn-glow ${
                        selected3DMode === "heatmap"
                          ? "bg-purple-600/20 border border-purple-500/20 text-purple-300"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      3D Heatmap
                    </button>
                    <button
                      onClick={() => setSelected3DMode("waves")}
                      className={`text-xs font-mono font-bold px-3 py-1.5 rounded-lg transition-all neon-btn-glow ${
                        selected3DMode === "waves"
                          ? "bg-purple-600/20 border border-purple-500/20 text-purple-300"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      3D Waves
                    </button>
                  </div>
                </div>

                {/* Render active 3D container */}
                {selected3DMode === "globe" && <Globe3D coins={coins} />}
                {selected3DMode === "heatmap" && <Heatmap3D coins={coins} />}
                {selected3DMode === "waves" && <Waves3D />}

              </div>
            )}

            {/* TAB 2: Spot Market Spotlights */}
            {activeTab === "market" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-display font-black text-slate-100 flex items-center gap-2">
                    <TrendingUp size={20} className="text-purple-400" />
                    Spot Market Spotlights
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Tampilkan semua aset kripto global dengan update real-time, volume 24h, dan charting interaktif.
                  </p>
                </div>

                <MarketTable coins={coins} onRefresh={fetchMarketData} />
              </div>
            )}

            {/* TAB 3: Advanced Indicators */}
            {activeTab === "onchain" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-display font-black text-slate-100 flex items-center gap-2">
                    <Layers size={20} className="text-purple-400" />
                    Advanced On-Chain Indicators
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Analisis whale movements, liquid staking yields, dan modifikasi stochastic RSI parameters dalam sandbox interaktif.
                  </p>
                </div>

                <MarketIntelligence coins={coins} />
              </div>
            )}

            {/* TAB 4: Smart Portfolios */}
            {activeTab === "portfolio" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-display font-black text-slate-100 flex items-center gap-2">
                    <Wallet size={20} className="text-purple-400" />
                    Smart Portfolio Management
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Pantau alokasi, hitung diversifikasi, kelola transaksi, dan integrasikan multi-wallet secara aman.
                  </p>
                </div>

                <PortfolioTracker coins={coins} />
              </div>
            )}

            {/* TAB 5: AI Neural Audits */}
            {activeTab === "ai" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-display font-black text-slate-100 flex items-center gap-2">
                    <Brain size={20} className="text-purple-400" />
                    AI Intelligence Audit Recommendations
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Aktifkan audit intelijen untuk prediksi BUY/SELL/HOLD secara teknikal didukung oleh model saraf Gemini.
                  </p>
                </div>

                <AIRecommendation coins={coins} />
              </div>
            )}

            {/* TAB 6: Intelligent news feed */}
            {activeTab === "news" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-display font-black text-slate-100 flex items-center gap-2">
                    <Newspaper size={20} className="text-purple-400" />
                    Intelligent News Aggregator & Analyzer
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Agregasi berita real-time dari 50+ portal media crypto global dengan sentiment scoring dan summarization otomatis Gemini.
                  </p>
                </div>

                <NewsFeed onRefresh={fetchMarketData} />
              </div>
            )}

            {/* TAB 7: FAS Tokenomics & NFT Ecosystem */}
            {activeTab === "fas" && (
              <FasEcosystemHub onRefreshPortfolio={fetchMarketData} />
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* Morphing Ring Loader Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/75 backdrop-blur-[6px]"
          >
            <div className="relative flex items-center justify-center w-48 h-48">
              {/* Morphing Ring 1 */}
              <motion.div
                animate={{
                  borderRadius: ["42% 58% 70% 30% / 45% 45% 55% 55%", "70% 30% 52% 48% / 60% 40% 60% 40%", "42% 58% 70% 30% / 45% 45% 55% 55%"],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute w-36 h-36 border-2 border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
              />
              {/* Morphing Ring 2 */}
              <motion.div
                animate={{
                  borderRadius: ["50% 50% 30% 70% / 50% 60% 40% 60%", "30% 70% 70% 30% / 50% 30% 70% 50%", "50% 50% 30% 70% / 50% 60% 40% 60%"],
                  rotate: [360, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute w-32 h-32 border-2 border-dashed border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.15)]"
              />
              {/* Core Ledger Hub */}
              <motion.div
                animate={{
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute w-20 h-20 rounded-full bg-slate-950/90 border border-slate-800 flex flex-col items-center justify-center shadow-2xl"
              >
                <Cpu size={24} className="text-cyan-400 animate-pulse mb-1" />
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest animate-pulse">LEDGER</span>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-center mt-6 z-10"
            >
              <h3 className="text-slate-100 font-display font-black text-lg tracking-tight flex items-center justify-center gap-2">
                SYNCHRONIZING CONSENSUS LEDGER
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-2 font-mono uppercase tracking-widest">
                Scraping Portals • Deep Neural Alignment
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* COMPACT FOOTER FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950/80 px-4 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-slate-500 gap-4 mt-12">
        <span>© 2026 FASCAP RESEARCH LABS. ALL BLOCKCHAIN RIGHTS RESERVED.</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> SECURE AES-256 SSL
          </span>
          <span>•</span>
          <span>POWERED BY GOOGLE GEMINI 3.5</span>
        </div>
      </footer>

    </div>
  );
}
