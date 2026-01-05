
import React, { useState } from 'react';
import { SEOResult } from '../types';

interface ResultCardProps {
  data: SEOResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAllTags = () => {
    const allTags = data.tags.map(t => t.text).join(', ');
    navigator.clipboard.writeText(allTags);
    setCopied('all-tags');
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAllHashtags = () => {
    const hashtags = data.hashtags.join(' ');
    navigator.clipboard.writeText(hashtags);
    setCopied('all-hashtags');
    setTimeout(() => setCopied(null), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 95) return 'text-green-400';
    if (score >= 85) return 'text-blue-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getCompetitionBg = (score: number) => {
    if (score < 30) return 'bg-green-500/10 border-green-500/20';
    if (score < 60) return 'bg-yellow-500/10 border-yellow-500/20';
    return 'bg-red-500/10 border-red-500/20';
  };

  const getCompetitionColor = (score: number) => {
    if (score < 30) return 'text-green-400';
    if (score < 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getIntentColor = (intent: string) => {
    switch (intent) {
      case 'Informational': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Navigational': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Transactional': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Commercial': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Priority #1': return 'text-white bg-red-600 border-red-500';
      case 'Priority #2-5': return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      case 'Keep': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'Replace': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'Remove': return 'text-red-400 bg-red-500/20 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Optimized': return 'bg-green-500/20 text-green-400 border border-green-500/30';
      case 'Underutilized': return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
      case 'Overutilized': return 'bg-red-500/20 text-red-400 border border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* 100/100 Roadmap Panel */}
      <section className="glass-panel p-6 rounded-3xl shadow-2xl border-2 border-blue-500/40 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4">
          <span className="text-[10px] font-black uppercase bg-blue-600 px-3 py-1 rounded-full text-white shadow-lg shadow-blue-600/40">Traffic Siphon Mode</span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex flex-col items-center justify-center bg-blue-500/5 rounded-2xl p-6 border border-blue-500/10">
            <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Algorithm Power</div>
            <div className={`text-6xl font-black ${getScoreColor(data.seoScore)}`}>
              {data.seoScore}<span className="text-xl opacity-40">/100</span>
            </div>
            <div className="mt-4 flex gap-1">
              {[...Array(10)].map((_, i) => (
                <div key={i} className={`h-1.5 w-3 rounded-full ${i < data.seoScore/10 ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]' : 'bg-white/5'}`}></div>
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-5">
            <div className="flex items-center justify-between">
               <h3 className="text-sm font-black uppercase text-gray-300 tracking-tighter flex items-center gap-2">
                 <i className="fa-solid fa-chart-line text-blue-400"></i> Performance Breakthrough Checklist
               </h3>
               <span className="text-[10px] text-gray-500 font-bold italic">Fix Rank #30</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-500 font-black uppercase">High Volume Ranked</span>
                  <span className="text-blue-400 font-black text-xs">{data.checklist.highVolumeRankedTags}/5</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-blue-500" style={{width:`${data.checklist.highVolumeRankedTags*20}%`}}></div></div>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-500 font-black uppercase">Triple Match Sync</span>
                  <span className="text-green-500 font-black text-xs">{data.checklist.tripledKeywords}/5</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-green-500" style={{width:`${data.checklist.tripledKeywords*20}%`}}></div></div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-red-600/10 p-3 rounded-xl border border-red-600/20">
              <i className="fa-solid fa-triangle-exclamation text-red-500 text-sm"></i>
              <p className="text-[11px] text-gray-300 leading-tight">
                <span className="text-red-500 font-bold uppercase">Rank Warning:</span> Your keywords are in the rank #30 valley. We've shifted focus to the <span className="text-white font-bold">2026 Human Funnel</span> keywords to trigger the algorithm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Viral Momentum Section */}
      <section className="glass-panel p-6 rounded-2xl shadow-xl border-b-4 border-b-red-500">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-fire-flame-curved text-red-500 animate-pulse"></i> Viral Momentum: 2026 Trending
          </h3>
          <span className="text-[10px] font-black text-red-500 uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">Emerging Trends</span>
        </div>
        <div className="flex flex-wrap gap-3">
           {data.trendingKeywords.map((kw, idx) => (
             <div key={idx} className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-3 transition-all cursor-default group">
                <span className="text-sm font-bold text-gray-200 group-hover:text-white">{kw}</span>
                <i className="fa-solid fa-arrow-trend-up text-green-500 text-[10px]"></i>
             </div>
           ))}
        </div>
        <p className="text-[10px] text-gray-500 mt-4 italic leading-relaxed">
          <i className="fa-solid fa-circle-info mr-1"></i> These keywords are gaining high velocity in 2026. Use them in your pinned comment or video chapters to catch the rising search volume.
        </p>
      </section>

      {/* Competitor Intelligence & Gap Analysis Section */}
      <section className="glass-panel p-6 rounded-2xl shadow-xl border-l-4 border-l-purple-500 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <i className="fa-solid fa-user-secret text-6xl"></i>
        </div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-radar text-purple-500"></i> Competitor Market Intel & Gap Analysis
          </h3>
          <span className="text-[10px] font-black uppercase bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full border border-purple-500/30">Competitive Analysis</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Competitor Tags */}
          <div className="space-y-3">
             <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
               <i className="fa-solid fa-users text-purple-500"></i> Top Competitor "Elite" Tags
             </h4>
             <div className="flex flex-wrap gap-2">
                {data.competitorIntelligence.topCompetitorTags.map((tag, idx) => (
                  <span key={idx} className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-xs text-gray-400 font-medium">
                    {tag}
                  </span>
                ))}
             </div>
          </div>

          {/* Overlap Analysis */}
          <div className="space-y-3">
             <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
               <i className="fa-solid fa-code-compare text-blue-500"></i> Market Overlap Analysis
             </h4>
             <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-sm text-gray-300 leading-relaxed italic">
                "{data.competitorIntelligence.overlapAnalysis}"
             </div>
          </div>

          {/* Gap Opportunities */}
          <div className="space-y-3">
             <h4 className="text-[10px] font-black text-yellow-500 uppercase tracking-widest flex items-center gap-2">
               <i className="fa-solid fa-lightbulb"></i> Market Gap Opportunities
             </h4>
             <div className="space-y-2">
                {data.competitorIntelligence.gapOpportunities.map((gap, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-yellow-500/5 rounded-xl border border-yellow-500/10 group">
                    <div className="flex flex-col">
                       <span className="text-xs font-bold text-white group-hover:text-yellow-400 transition-colors">{gap.text}</span>
                       <span className="text-[9px] text-gray-500 font-black uppercase">{gap.volume} VOLUME</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-green-500/20 px-2 py-1 rounded-lg">
                       <i className="fa-solid fa-arrow-trend-up text-green-500 text-[10px]"></i>
                       <span className="text-[10px] font-black text-green-400">{gap.rankPotential}% Potential</span>
                    </div>
                  </div>
                ))}
             </div>
             <p className="text-[9px] text-gray-500 mt-2 italic text-center">* Targeting these "Gaps" is the fastest way to rank #1.</p>
          </div>
        </div>
      </section>

      {/* Search Intent Analysis Section */}
      <section className="glass-panel p-6 rounded-2xl shadow-xl border-l-4 border-l-blue-500">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-brain text-blue-500"></i> 2026 Search Intent Analysis
          </h3>
          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border ${getIntentColor(data.searchIntentAnalysis.intentType)}`}>
            {data.searchIntentAnalysis.intentType} Intent
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
            <h4 className="text-[10px] font-black text-gray-500 uppercase mb-2 tracking-widest">Audience Psychology</h4>
            <p className="text-sm text-gray-300 italic">"{data.searchIntentAnalysis.description}"</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
            <h4 className="text-[10px] font-black text-gray-500 uppercase mb-2 tracking-widest">SEO Alignment Strategy</h4>
            <p className="text-sm text-gray-300 leading-relaxed">{data.searchIntentAnalysis.alignmentStrategy}</p>
          </div>
        </div>
      </section>

      {/* Tag Audit Section */}
      {data.tagAudit && data.tagAudit.length > 0 && (
        <section className="glass-panel p-6 rounded-2xl shadow-xl border-l-4 border-l-orange-500">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <i className="fa-solid fa-list-check text-orange-500"></i> Human Search Funnel Audit
              </h3>
              <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider">Mimicking how real humans search in 2026</p>
            </div>
          </div>
          
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-[10px] uppercase font-bold text-gray-500">
                  <th className="pb-4 pl-2">Existing Tag</th>
                  <th className="pb-4 text-center">Recommended Action</th>
                  <th className="pb-4 pr-2">Optimization Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.tagAudit.map((item, idx) => (
                  <tr key={idx} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 pl-2 font-bold text-sm text-white">{item.tag}</td>
                    <td className="py-4 text-center">
                      <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-md border ${getActionColor(item.action)}`}>
                        {item.action}
                      </span>
                    </td>
                    <td className="py-4 pr-2 text-xs text-gray-400 leading-relaxed max-w-[300px]">
                      {item.reason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Optimized Titles & Hashtags */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="glass-panel p-6 rounded-2xl shadow-xl border-t-2 border-t-red-600">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <i className="fa-solid fa-bolt text-red-500"></i> Elite Power Titles
            </h3>
          </div>
          <div className="space-y-3">
            {data.suggestedTitles.map((title, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10 group relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="text-gray-200 text-sm pr-4 truncate">{title}</span>
                <button onClick={() => copyToClipboard(title, `title-${idx}`)} className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-gray-400">
                  {copied === `title-${idx}` ? <i className="fa-solid fa-check text-green-500"></i> : <i className="fa-regular fa-copy"></i>}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel p-6 rounded-2xl shadow-xl border-t-2 border-t-blue-400">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <i className="fa-solid fa-hashtag text-blue-400"></i> Quad-Match Hashtags
            </h3>
            <button onClick={copyAllHashtags} className="text-[10px] bg-blue-400/20 text-blue-400 px-3 py-1 rounded font-black hover:bg-blue-400/30 transition-colors">
              {copied === 'all-hashtags' ? 'COPIED' : 'COPY ALL'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2 p-4 bg-white/5 rounded-lg border border-white/10">
            {data.hashtags.map((tag, idx) => (
              <span key={idx} className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm font-bold border border-blue-500/20">
                {tag.startsWith('#') ? tag : `#${tag}`}
              </span>
            ))}
          </div>
          <p className="text-[10px] text-gray-500 mt-3 italic">* Add these at the bottom of your description for extra ranking weight.</p>
        </section>
      </div>

      {/* Meta-Desc & Synergy Mapping */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="glass-panel p-6 rounded-2xl shadow-xl border-t-2 border-t-green-600">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <i className="fa-solid fa-wand-magic-sparkles text-green-500"></i> Optimized Meta-Desc
            </h3>
            <button onClick={() => copyToClipboard(data.optimizedDescription, 'desc')} className="text-[10px] bg-green-600/20 text-green-500 px-3 py-1 rounded font-black hover:bg-green-600/30 transition-colors">
              {copied === 'desc' ? 'COPIED' : 'COPY ALL'}
            </button>
          </div>
          <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-gray-300 text-[13px] leading-relaxed italic max-h-40 overflow-y-auto custom-scrollbar">
            {data.optimizedDescription}
          </div>
        </section>

        <section className="glass-panel p-6 rounded-2xl shadow-xl border-t-2 border-t-orange-500">
          <h3 className="text-xl font-bold flex items-center gap-2 mb-4">
            <i className="fa-solid fa-project-diagram text-orange-500"></i> Keyword Synergy
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {data.keywordSynergy.slice(0, 4).map((metric, idx) => (
              <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/5">
                <div className="text-[11px] font-black text-white truncate mb-2">{metric.keyword}</div>
                <div className={`text-[8px] font-black uppercase text-center py-1 rounded ${getStatusColor(metric.status)}`}>
                  {metric.status}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* PERFORMANCE TAGS (ELITE) */}
      <section className="glass-panel p-6 rounded-2xl shadow-xl border-t-2 border-t-blue-600">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold flex items-center gap-2">
              <i className="fa-solid fa-fire text-blue-500"></i> Elite Performance Tags (2026)
            </h3>
            <p className="text-[11px] text-gray-500 mt-1 uppercase">Place these at the START of your tags list for highest rank potential</p>
          </div>
          <button 
            onClick={copyAllTags}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black transition-all shadow-lg shadow-blue-600/30"
          >
            {copied === 'all-tags' ? <><i className="fa-solid fa-check"></i> ALL COPIED</> : <><i className="fa-solid fa-copy"></i> COPY ALL TAGS</>}
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.tags.map((tag, idx) => (
            <div key={idx} className={`p-4 rounded-xl border-2 flex flex-col gap-3 transition-all relative overflow-hidden group ${tag.isHighVolumeRanked ? 'border-blue-500/40 bg-blue-500/10 shadow-[inset_0_0_20px_rgba(59,130,246,0.1)]' : getCompetitionBg(tag.competition)}`}>
              {tag.isHighVolumeRanked && (
                <div className="absolute top-0 right-0 bg-blue-600 text-[8px] font-black text-white px-3 py-1 rounded-bl-lg tracking-widest shadow-lg">TOP 5 RANKED</div>
              )}
              <div className="flex justify-between items-start">
                <span className="font-black text-gray-100 text-sm group-hover:text-blue-400 transition-colors truncate">{tag.text}</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1.5">
                   <span className={`w-2 h-2 rounded-full ${tag.volume === 'High' ? 'bg-blue-500 animate-pulse' : 'bg-gray-500'}`}></span>
                   <span className="text-gray-400 font-bold uppercase">{tag.volume} VOL</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 uppercase font-black">Competition</span>
                  <span className={getCompetitionColor(tag.competition)}>{tag.competition}%</span>
                </div>
              </div>
              <div className="w-full h-1 bg-black/50 rounded-full overflow-hidden">
                <div className={`h-full ${tag.competition < 30 ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${tag.competition}%` }}></div>
              </div>
              <div className="flex items-center justify-between mt-1 pt-2 border-t border-white/5">
                <span className="text-[9px] text-gray-500 font-bold uppercase">Rank Potential</span>
                <div className="flex items-center gap-1 text-green-400 font-black text-xs">
                  {tag.rankPotential}% <i className="fa-solid fa-up-long"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Verified SERP Sources */}
      {data.searchGroundingSources.length > 0 && (
        <div className="px-6 py-4 bg-white/5 rounded-3xl border border-white/10 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
            <i className="fa-solid fa-shield-halved text-green-500"></i> Competitor Analysis Sources (Verified)
          </div>
          <div className="flex flex-wrap gap-4">
            {data.searchGroundingSources.slice(0, 5).map((source, idx) => (
              <a key={idx} href={source.uri} target="_blank" rel="noopener noreferrer" className="text-[10px] text-blue-500 hover:text-white font-bold flex items-center gap-1.5 bg-blue-500/5 px-3 py-1 rounded-full border border-blue-500/20 transition-all hover:bg-blue-500/20">
                <i className="fa-brands fa-youtube"></i> {source.title.substring(0, 30)}...
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultCard;
