import React from "react";
import { Sparkles, Layers, RefreshCcw, Cpu, Globe, Share, Lock } from "lucide-react";

export default function FeaturesSection() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="features-benefits" className="py-24 bg-slate-900/40 border-t border-slate-900 relative">
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
            🚀 ADVANCED ENGINE FEATURES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans mb-4">
            Built for high-volume content developers & creators.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans">
            We don't do mock automation. We've packed Fmttr with real translation components that align with Ghost layout tags, Character thresholds, and Feed algorithm parameters.
          </p>
        </div>

        {/* Bento / Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Feature 1 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 hover:border-indigo-500/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Smart Header Translation</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Auto-maps complex parent headers (`#`, `##`, `###`) to the corresponding header levels of the destination publisher. Substack structures are protected.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 hover:border-indigo-500/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              <RefreshCcw className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Social Twitter Segmenter</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Finds optimal paragraph boundaries and divides lengthy text drafts into clean sequentially marked Twitter/X threads within the 280-char ceiling.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 hover:border-indigo-500/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Gemini 3.5 AI Refinement</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Leverage fast, lightweight Gemini 3.5 models to polish grammar, suggest viral engagement queries, or generate hashtags matching LinkedIn feeds.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 hover:border-indigo-500/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Direct API Syncing</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Connect to your Ghost instance or Buffer queues through authentic token lines. Ship content immediately without manually opening five tabs.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 hover:border-indigo-500/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              <Share className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">One-Click Clipboard copy</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Simply click 'Copy Output' to extract formatted blocks cleanly with complete paragraph spacings if you prefer standard manual shipping.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 hover:border-indigo-500/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Secure Background Refresh</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Developer tokens remain encrypted using AES-256 blocks inside server vaults. No keys or client secrets are ever visible in browser developer tools.
            </p>
          </div>

        </div>

        {/* Feature Bottom banner */}
        <div className="mt-16 bg-gradient-to-r from-indigo-950/25 to-slate-950 p-8 border border-slate-900 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md text-center sm:text-left">
          <div>
            <h4 className="text-base font-extrabold text-slate-200 mb-1">Looking for team sharing or multiple accounts?</h4>
            <p className="text-xs text-slate-400">Our Scale Team Plan gives you full collaborative workspaces and multi-key support.</p>
          </div>
          <button
            id="features-cta"
            onClick={() => scrollTo("pricing")}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition shadow-lg shadow-indigo-600/20 whitespace-nowrap"
          >
            See Scaled Tiers
          </button>
        </div>

      </div>
    </section>
  );
}
