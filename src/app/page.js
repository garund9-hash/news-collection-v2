"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, Zap, TrendingUp, Tag, Activity } from "lucide-react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [newsData, setNewsData] = useState(null);
  const [error, setError] = useState(null);

  const fetchNewsParams = async (searchQuery) => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setError(null);
    setNewsData(null);

    try {
      // 1. Fetch from Naver
      const resNews = await fetch(`/api/news?query=${encodeURIComponent(searchQuery)}`);
      if (!resNews.ok) throw new Error("Failed to fetch news from generic sources.");
      const dataNews = await resNews.json();
      
      const articles = dataNews.items?.slice(0, 15) || []; // Send top 15 strictly
      if (articles.length === 0) throw new Error("No news found for this topic.");

      // 2. Analyze with OpenAI
      const resAnalyze = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ articles, query: searchQuery }),
      });
      
      if (!resAnalyze.ok) throw new Error("Failed to analyze news.");
      
      const analysis = await resAnalyze.json();
      setNewsData(analysis);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchNewsParams(query);
  };

  const getSentimentColor = (sentiment) => {
    switch(sentiment?.toLowerCase()) {
      case "positive": return "text-[#39ff14] border-[#39ff14]";
      case "negative": return "text-[#ff007f] border-[#ff007f]";
      default: return "text-[#00f0ff] border-[#00f0ff]";
    }
  };

  return (
    <main className="relative min-h-screen py-16 px-6 md:px-12 lg:px-24 mx-auto max-w-7xl font-body">
      {loading && <div className="scan-line block" />}

      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16 text-center"
      >
        <h1 className="text-6xl md:text-8xl font-display uppercase tracking-wider mb-4">
          Neural <span className="text-gradient">Pulse</span>
        </h1>
        <p className="text-muted-color text-lg md:text-xl tracking-wide">
          Real-time AI News Intelligence & Summarization
        </p>
      </motion.div>

      {/* Search Input */}
      <motion.form 
        onSubmit={handleSearch}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-3xl mx-auto mb-12 relative z-10"
      >
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00f0ff] to-[#ff007f] rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
          <div className="relative flex items-center bg-[#121212] rounded-2xl p-2 border border-[#2a2a2a]">
            <Search className="w-6 h-6 ml-4 text-[#8888] group-hover:text-[#00f0ff] transition-colors" />
            <input
              type="text"
              placeholder="Enter context, topic, or keyword..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent border-none text-white px-4 py-4 text-lg focus:outline-none placeholder:text-[#555]"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-[#f3f3f3] text-black font-bold uppercase tracking-wider rounded-xl hover:bg-white active:scale-95 transition-all disabled:opacity-50"
            >
              Analyze
            </button>
          </div>
        </div>

        {/* Quick Presets */}
        <div className="flex justify-center gap-4 mt-8">
          {["오늘", "이번 주"].map((preset, idx) => (
            <button
              key={preset}
              type="button"
              onClick={() => { setQuery(preset); fetchNewsParams(preset); }}
              className="px-6 py-2 rounded-full border border-[#2a2a2a] text-[#888] hover:text-[#fff] hover:border-[#fff] transition-all text-sm uppercase tracking-widest bg-black/50 backdrop-blur-md"
            >
              {preset === "오늘" ? "Today's Pulse" : "This Week's Pulse"}
            </button>
          ))}
        </div>
      </motion.form>

      {/* Loading State */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <Loader2 className="w-12 h-12 animate-spin text-[#00f0ff] mb-6" />
            <motion.p 
              animate={{ opacity: [0.5, 1, 0.5] }} 
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-[#00f0ff] font-display text-2xl tracking-widest uppercase"
            >
              Synthesizing Global Data Streams...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error State */}
      {error && !loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-10">
          <p className="text-[#ff007f] text-xl border border-[#ff007f] bg-[#ff007f]/10 inline-block px-6 py-3 rounded-lg">
            Error: {error}
          </p>
        </motion.div>
      )}

      {/* Results Dashboard */}
      <AnimatePresence>
        {newsData && !loading && (
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12"
          >
            {/* Main Summary Panel */}
            <div className="lg:col-span-2 space-y-8">
              <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#00f0ff] to-[#ff007f]"></div>
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="text-[#00f0ff]" />
                  <h2 className="text-3xl font-display uppercase tracking-widest">Executive Summary</h2>
                </div>
                <p className="text-xl leading-relaxed text-[#ddd] font-light">
                  {newsData.summary}
                </p>
              </div>

              {/* Trend Insights */}
              <div className="glass-panel p-8 rounded-3xl border border-[#2a2a2a]">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="text-[#ff007f]" />
                  <h2 className="text-3xl font-display uppercase tracking-widest">Trend Insights</h2>
                </div>
                <p className="text-lg leading-relaxed text-[#bbb]">
                  {newsData.trendInsights}
                </p>
              </div>
            </div>

            {/* Right Column: Metadata */}
            <div className="space-y-8">
              
              {/* Sentiment Analysis */}
              <div className={`glass-panel p-8 rounded-3xl border ${getSentimentColor(newsData.sentiment?.label).replace('text-', 'border-').split(' ')[1] || 'border-[#2a2a2a]'}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Activity className={getSentimentColor(newsData.sentiment?.label).split(' ')[0]} />
                    <h3 className="text-xl font-display uppercase">Sentiment</h3>
                  </div>
                  <span className={`text-2xl font-bold uppercase tracking-wider ${getSentimentColor(newsData.sentiment?.label).split(' ')[0]}`}>
                    {newsData.sentiment?.label || "Neutral"}
                  </span>
                </div>
                {/* Confidence Bar */}
                <div className="h-2 w-full bg-[#2a2a2a] rounded-full mb-4 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(newsData.sentiment?.score || 0.5) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full ${getSentimentColor(newsData.sentiment?.label).replace('text-', 'bg-').split(' ')[0]}`} 
                  />
                </div>
                <p className="text-sm text-[#888] italic">"{newsData.sentiment?.reasoning}"</p>
              </div>

              {/* Keywords */}
              <div className="glass-panel p-8 rounded-3xl bg-[#121212]">
                <div className="flex items-center gap-3 mb-6">
                  <Tag className="text-white" />
                  <h3 className="text-xl font-display uppercase">Key Entities</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {newsData.keywords?.map((kw, i) => (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1 * i }}
                      key={kw.word}
                      className="px-4 py-2 rounded-xl bg-[#222] border border-[#333] flex items-center gap-2 group hover:border-[#00f0ff] transition-colors"
                    >
                      <span className="text-[#fff] group-hover:text-[#00f0ff] transition-colors">{kw.word}</span>
                      <span className="text-xs text-[#666] leading-none block pt-0.5">{kw.importance}/10</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="glass-panel p-8 rounded-3xl">
                <h3 className="text-xl font-display uppercase mb-4 text-[#888]">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {newsData.categories?.map((cat, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-[#1a1a1a] text-xs uppercase tracking-widest border border-[#333]">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
