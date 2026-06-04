import React from "react";
import { Sparkles, CheckCircle, Zap, Shield, Share2 } from "lucide-react";

export default function SolutionSection() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="solution-overview" className="py-24 bg-slate-900/40 relative border-t border-slate-900">
      <div className="absolute top-1/3 right-10 w-[200px] h-[200px] bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> SOLUTION OVERVIEW
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans mb-4">
            Your single Markdown file, perfectly optimized for every feed.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans">
            Fmttr takes a raw markdown draft, maps character ceilings, reframes social headers, and generates beautiful output snippets ready for publishing inside Substack, Ghost, LinkedIn, and Twitter/X feeds in seconds.
          </p>
        </div>

        {/* Benefits Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          
          {/* Card 1 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6.5 hover:border-indigo-500/30 transition-all duration-300 shadow-md">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Write in Your Editor</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Keep using Obsidian, Typora, VS Code, or Notion. Your files stay the local, offline-ready standalone source of truth.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6.5 hover:border-indigo-500/30 transition-all duration-300 shadow-md">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Feed-Perfect Layouts</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              The AI maps heading hierarchies, extracts social thread blocks under 280 characters, and injects clean LinkedIn bullet markers automatically.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6.5 hover:border-indigo-500/30 transition-all duration-300 shadow-md">
            <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-5">
              <Share2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Secure API Publishing</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Integrate directly with Ghost CMS, Beehiiv, or Buffer pipelines. Store tokens safely and let Fmttr handle token refreshes in the background.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6.5 hover:border-indigo-500/30 transition-all duration-300 shadow-md">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-5">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-200 mb-2">Military-Grade Security</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              No developer credentials or API keys are ever leaked to the browser. Your master workspace stays authenticated via Cloud KMS nodes.
            </p>
          </div>

        </div>

        {/* Dynamic Proof / Core Value Card split */}
        <div id="core-solution-preview" className="bg-gradient-to-br from-indigo-950/20 to-slate-950 border border-slate-800/80 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-md">
            <h3 className="text-xl font-extrabold text-slate-200 mb-2">Our Ultimate Promise</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              "We built Fmttr because we were tired of copy-pasting the exact same technical blogs into five different publishing platform layouts and crying when line breaks broke. We give you back your Sunday afternoons."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-[11px] font-bold text-indigo-300">
                FM
              </div>
              <div>
                <p className="text-xs font-bold text-slate-300">The Fmttr Core Architecture Team</p>
                <p className="text-[10px] text-slate-500">Technical Founders</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              id="solution-test-btn"
              onClick={() => scrollTo("fmttr-playground")}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-indigo-600/20"
            >
              Transform Markdown Live
            </button>
            <button
              id="solution-pricing-btn"
              onClick={() => scrollTo("pricing")}
              className="px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl text-xs font-bold transition"
            >
              See Pricing Plans
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
