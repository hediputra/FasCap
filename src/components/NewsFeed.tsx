import React, { useState, useEffect } from "react";
import { NewsArticle } from "../types.js";
import { Sparkles, Filter, Newspaper, MessageSquare, AlertCircle, RefreshCw, X, ArrowUpRight } from "lucide-react";

interface NewsFeedProps {
  onRefresh: () => void;
}

export default function NewsFeed({ onRefresh }: NewsFeedProps) {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSentiment, setSelectedSentiment] = useState<string>("All");
  const [selectedCoin, setSelectedCoin] = useState<string>("All");
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  
  // AI summary states
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [aiTakeaways, setAiTakeaways] = useState<string[]>([]);
  const [aiLoading, setAiLoading] = useState(false);

  // Fetch News articles from server
  const fetchNewsData = async () => {
    try {
      let query = "/api/news?";
      if (selectedCategory !== "All") query += `category=${selectedCategory}&`;
      if (selectedSentiment !== "All") query += `sentiment=${selectedSentiment}&`;
      if (selectedCoin !== "All") query += `search=${selectedCoin}&`;
      
      const res = await fetch(query);
      const data = await res.json();
      setNews(data);
    } catch (err) {
      console.error("Failed to fetch news feed:", err);
    }
  };

  useEffect(() => {
    fetchNewsData();
  }, [selectedCategory, selectedSentiment, selectedCoin]);

  // Request AI summarization from Gemini
  const handleSummarize = async (articleId: string) => {
    setAiLoading(true);
    setAiSummary(null);
    setAiTakeaways([]);
    try {
      const res = await fetch("/api/news/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ articleId })
      });
      const data = await res.json();
      if (data.summary) {
        setAiSummary(data.summary);
        setAiTakeaways(data.keyTakeaways || []);
      }
    } catch (err) {
      console.error("AI summarization failed:", err);
    } finally {
      setAiLoading(false);
    }
  };

  // Close summary details
  const handleCloseModal = () => {
    setActiveArticle(null);
    setAiSummary(null);
    setAiTakeaways([]);
  };

  const getSentimentPill = (sentiment: string) => {
    if (sentiment === "Positive") {
      return "bg-emerald-950/40 border-emerald-500/20 text-emerald-400";
    } else if (sentiment === "Negative") {
      return "bg-rose-950/40 border-rose-500/20 text-rose-400";
    } else {
      return "bg-slate-800 border-slate-700 text-slate-300";
    }
  };

  const categories = ["All", "Regulation", "Technology", "Adoption", "Market", "Whales"];
  const sentiments = ["All", "Positive", "Negative", "Neutral"];
  const coins = ["All", "BTC", "ETH", "SOL", "AVAX", "DOGE", "BONK"];

  return (
    <div className="flex flex-col gap-6">
      
      {/* Filters and Search Toolbar */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col md:flex-row gap-4 items-start md:items-center justify-between shadow-xl">
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-purple-400" />
          <span className="text-xs font-mono font-bold uppercase text-slate-300">Filter Berita</span>
        </div>

        <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
          {/* Category Dropdown */}
          <div className="flex-1 sm:flex-initial">
            <span className="text-[10px] font-mono text-slate-500 block mb-1 uppercase">Kategori</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 w-full"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Sentiment Dropdown */}
          <div className="flex-1 sm:flex-initial">
            <span className="text-[10px] font-mono text-slate-500 block mb-1 uppercase">Sentimen</span>
            <select
              value={selectedSentiment}
              onChange={(e) => setSelectedSentiment(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 w-full"
            >
              {sentiments.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Coin Token Dropdown */}
          <div className="flex-1 sm:flex-initial">
            <span className="text-[10px] font-mono text-slate-500 block mb-1 uppercase">Koin Terkait</span>
            <select
              value={selectedCoin}
              onChange={(e) => setSelectedCoin(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 w-full"
            >
              {coins.map(cn => <option key={cn} value={cn}>{cn === "All" ? "All Coins" : cn}</option>)}
            </select>
          </div>

          <button
            onClick={fetchNewsData}
            className="text-xs font-mono border border-slate-800 hover:border-cyan-500/30 text-slate-400 hover:text-cyan-400 px-3 py-2 rounded-lg mt-5 transition-all flex items-center gap-1"
          >
            <RefreshCw size={12} /> Sync
          </button>
        </div>
      </div>

      {/* Grid List of news articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map((article) => (
          <div
            key={article.id}
            onClick={() => {
              setActiveArticle(article);
              handleSummarize(article.id); // Pre-fetch summary when opened!
            }}
            className="bg-slate-900 border border-slate-800 hover:border-purple-500/30 rounded-2xl p-5 cursor-pointer flex flex-col justify-between gap-5 transition-all shadow-xl hover:-translate-y-1"
          >
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono bg-slate-800 text-slate-400 px-2 py-0.5 rounded uppercase tracking-wider">
                  {article.category}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getSentimentPill(article.sentiment)}`}>
                  {article.sentiment}
                </span>
              </div>

              <h4 className="font-bold text-sm text-slate-100 hover:text-purple-400 transition-colors line-clamp-2">
                {article.title}
              </h4>
              
              <p className="text-xs text-slate-400 mt-2 line-clamp-3">
                {article.content}
              </p>
            </div>

            <div className="border-t border-slate-800/60 pt-3.5 flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-500">{article.source} • {new Date(article.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute:'2-digit' })}</span>
              <div className="flex gap-1">
                {article.relatedCoins.map(sym => (
                  <span key={sym} className="bg-purple-950/40 text-purple-400 border border-purple-500/10 px-1.5 py-0.5 rounded">
                    {sym}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
        {news.length === 0 && (
          <div className="col-span-3 text-center py-12 text-slate-500 text-xs font-mono bg-slate-900 border border-slate-800 rounded-2xl">
            Tidak ada berita cryptocurrency yang sesuai dengan filter filter di atas.
          </div>
        )}
      </div>

      {/* Exquisite Reader & Gemini Summarization Modal Modal */}
      {activeArticle && (
        <div id="news-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="border-b border-slate-800 p-5 bg-slate-950/40 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Newspaper className="text-purple-400" size={18} />
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300">
                  FasCap Intelligent Reader
                </span>
              </div>
              <button
                onClick={handleCloseModal}
                className="text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 p-1 rounded-lg transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content Scroll area */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              <div>
                <div className="flex items-center gap-2.5 mb-3.5">
                  <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded uppercase">
                    {activeArticle.category}
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getSentimentPill(activeArticle.sentiment)}`}>
                    {activeArticle.sentiment} (Score: {activeArticle.sentimentScore})
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-black text-slate-100 leading-tight">
                  {activeArticle.title}
                </h3>
                <div className="text-xs font-mono text-slate-500 mt-2">
                  DIPUBLIKASIKAN OLEH {activeArticle.source.toUpperCase()} • {new Date(activeArticle.publishedAt).toLocaleString()}
                </div>
              </div>

              {/* Main text content */}
              <div className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans border-b border-slate-800/60 pb-6">
                {activeArticle.content}
              </div>

              {/* AI summarization results from Gemini */}
              <div className="bg-purple-950/15 border border-purple-500/20 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-purple-300 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-purple-400" />
                    Ringkasan Berita AI (Gemini Core Engine)
                  </h4>
                  {aiLoading && (
                    <RefreshCw size={14} className="animate-spin text-purple-400" />
                  )}
                </div>

                {aiLoading ? (
                  <div className="text-xs font-mono text-slate-500 animate-pulse">
                    Menganalisis poin-poin berita dan memprediksi sentimen dampak pasar...
                  </div>
                ) : aiSummary ? (
                  <div className="space-y-4 text-xs md:text-sm text-slate-300">
                    <div className="leading-relaxed font-sans whitespace-pre-line bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/40">
                      {aiSummary}
                    </div>

                    {aiTakeaways.length > 0 && (
                      <div>
                        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">Key Takeaways</div>
                        <ul className="space-y-1.5 font-sans">
                          {aiTakeaways.map((take, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-purple-400 select-none">•</span>
                              <span>{take}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="flex justify-between items-center border-t border-slate-800 pt-3.5">
                      <div className="text-[10px] font-mono text-slate-500 uppercase">Impact on Related coins: {activeArticle.relatedCoins.join(", ")}</div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-mono text-slate-400">IMPACT INDEX:</span>
                        <span className="text-sm font-mono font-black text-purple-300">{activeArticle.impactScore}/10</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <button
                      onClick={() => handleSummarize(activeArticle.id)}
                      className="bg-purple-600/20 border border-purple-500 text-purple-300 font-mono text-xs font-bold px-4 py-2 rounded-xl hover:bg-purple-600/30 transition-all inline-flex items-center gap-1.5"
                    >
                      <Sparkles size={14} /> Ringkas Ulang Artikel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-800 p-4 bg-slate-950/20 text-right">
              <a
                href={activeArticle.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 hover:underline"
              >
                Baca Selengkapnya di {activeArticle.source} <ArrowUpRight size={12} />
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
