
import React, { useState } from 'react';
import { analyzeYouTubeSEO } from './services/geminiService';
import { AppStatus, SEOResult } from './types';
import ResultCard from './components/ResultCard';

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [currentTitle, setCurrentTitle] = useState('');
  const [currentTags, setCurrentTags] = useState('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [result, setResult] = useState<SEOResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() && !videoUrl.trim()) {
      setError("Please provide at least a topic or a video link.");
      return;
    }

    setStatus(AppStatus.LOADING);
    setError(null);
    
    try {
      const data = await analyzeYouTubeSEO(topic, currentTitle, videoUrl, currentTags);
      setResult(data);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      setError(err.message || 'An error occurred while generating SEO insights.');
      setStatus(AppStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/10 px-4 py-4 mb-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-600/20">
              <i className="fa-brands fa-youtube text-white text-2xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">VidiBoost AI</h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Gemini 3 Pro</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm text-gray-400">
            <span className="text-white font-medium cursor-default transition-colors">Analyzer</span>
            <span className="hover:text-white cursor-pointer transition-colors">Keywords</span>
            <span className="hover:text-white cursor-pointer transition-colors">Rank Tracker</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4">
        {/* Input Section */}
        <section className="mb-12">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent leading-tight">
              Rank #1 on YouTube (2026)
            </h2>
          </div>

          <form onSubmit={handleSearch} className="glass-panel p-6 rounded-3xl shadow-2xl border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              <div className="space-y-4">
                <div className="relative group">
                  <label className="text-[10px] uppercase font-bold text-gray-500 ml-2 mb-1 block group-focus-within:text-red-500 transition-colors">Video Link (Optional)</label>
                  <div className="flex items-center bg-white/5 rounded-xl border border-white/10 focus-within:border-red-500 transition-all px-4">
                    <i className="fa-solid fa-link text-gray-600 group-focus-within:text-red-500"></i>
                    <input 
                      type="url" 
                      placeholder="Paste YouTube URL" 
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="w-full bg-transparent border-none outline-none px-4 py-3 text-sm placeholder:text-gray-700 focus:ring-0"
                    />
                  </div>
                </div>
                
                <div className="relative group">
                  <label className="text-[10px] uppercase font-bold text-gray-500 ml-2 mb-1 block group-focus-within:text-red-500 transition-colors">Current Title (Optional)</label>
                  <div className="flex items-center bg-white/5 rounded-xl border border-white/10 focus-within:border-red-500 transition-all px-4">
                    <i className="fa-solid fa-i-cursor text-gray-600 group-focus-within:text-red-500"></i>
                    <input 
                      type="text" 
                      placeholder="e.g., Bima Sakhi Yojana | Online Form" 
                      value={currentTitle}
                      onChange={(e) => setCurrentTitle(e.target.value)}
                      className="w-full bg-transparent border-none outline-none px-4 py-3 text-sm placeholder:text-gray-700 focus:ring-0"
                    />
                  </div>
                </div>
              </div>

              <div className="relative group flex flex-col h-full">
                <label className="text-[10px] uppercase font-bold text-gray-500 ml-2 mb-1 block group-focus-within:text-blue-500 transition-colors">Present Tags (Audit Mode)</label>
                <div className="flex-1 bg-white/5 rounded-xl border border-white/10 focus-within:border-blue-500 transition-all p-4 flex gap-3">
                  <i className="fa-solid fa-tags text-gray-600 group-focus-within:text-blue-500 pt-1"></i>
                  <textarea 
                    placeholder="Paste tags (e.g., bima sakhi, online form, yojana news)..." 
                    value={currentTags}
                    onChange={(e) => setCurrentTags(e.target.value)}
                    className="w-full bg-transparent border-none outline-none resize-none text-sm placeholder:text-gray-700 focus:ring-0 h-24 md:h-full"
                  />
                </div>
              </div>

              <div className="relative group flex flex-col h-full">
                <label className="text-[10px] uppercase font-bold text-gray-500 ml-2 mb-1 block group-focus-within:text-red-500 transition-colors">Primary Keyword (2026 Target)</label>
                <div className="flex-1 bg-white/5 rounded-xl border border-white/10 focus-within:border-red-500 transition-all p-4 flex gap-3">
                  <i className="fa-solid fa-quote-left text-gray-600 group-focus-within:text-red-500 pt-1"></i>
                  <textarea 
                    placeholder="e.g., Bima Sakhi Yojana 2026" 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-transparent border-none outline-none resize-none text-sm placeholder:text-gray-700 focus:ring-0 h-24 md:h-full"
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={status === AppStatus.LOADING}
              className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 text-lg ${
                status === AppStatus.LOADING 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30'
              }`}
            >
              {status === AppStatus.LOADING ? (
                <>
                  <div className="w-5 h-5 border-2 border-gray-500 border-t-white rounded-full animate-spin"></div>
                  Analyzing 2026 Search Intent...
                </>
              ) : (
                <>
                  Fix My Rankings for 2026
                  <i className="fa-solid fa-rocket"></i>
                </>
              )}
            </button>
          </form>
        </section>

        {/* Status Indicators */}
        {status === AppStatus.ERROR && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mb-8 flex items-center gap-3 animate-in fade-in zoom-in-95 duration-300">
            <i className="fa-solid fa-circle-exclamation text-xl"></i>
            <div>
              <p className="font-bold">Optimization Error</p>
              <p className="text-sm opacity-80">{error}</p>
            </div>
          </div>
        )}

        {status === AppStatus.LOADING && (
          <div className="space-y-6">
            <div className="glass-panel p-8 rounded-2xl animate-pulse space-y-6">
              <div className="flex gap-4">
                <div className="h-10 w-10 bg-white/10 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/4 bg-white/10 rounded"></div>
                  <div className="h-4 w-1/2 bg-white/5 rounded"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-12 w-full bg-white/5 rounded-xl"></div>
                <div className="h-12 w-full bg-white/5 rounded-xl"></div>
                <div className="h-12 w-full bg-white/5 rounded-xl"></div>
              </div>
            </div>
            <div className="text-center text-gray-500 text-sm animate-bounce">
              <i className="fa-solid fa-magnifying-glass-chart mr-2"></i>
              Siphoning human search funnels for 2026...
            </div>
          </div>
        )}

        {/* Results */}
        {status === AppStatus.SUCCESS && result && (
          <ResultCard data={result} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/5 py-10 px-4 text-center text-gray-500 text-sm">
        <p>&copy; 2026 VidiBoost AI. Advanced YouTube SEO Insights.</p>
        <div className="mt-4 flex justify-center gap-4">
          <span className="hover:text-white transition-colors cursor-pointer">Guide</span>
          <span className="hover:text-white transition-colors cursor-pointer">Privacy</span>
          <span className="hover:text-white transition-colors cursor-pointer">Contact</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
