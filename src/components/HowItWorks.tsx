import React from "react";
import { Sparkles, ArrowRight, Upload, Play, CheckCircle } from "lucide-react";

export default function HowItWorks() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="how-it-works" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="absolute bottom-12 right-12 w-[240px] h-[240px] bg-violet-600/5 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 text-indigo-400 border border-slate-800 text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
            🔄 WORKFLOW EXPLAINER
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans mb-4">
            From Draft to Distribution in 3 Simple Steps.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans">
            No bloated platform dashboards or painful setup instructions. Fmttr works alongside your preferred local markdown files to format outputs natively.
          </p>
        </div>

        {/* Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connector Line (visible on desktop) */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-slate-900 border-t border-dashed border-slate-800/80 z-0"></div>

          {/* Step 1 */}
          <div className="bg-slate-900/40 border border-slate-850 rounded-2xl p-6.5 relative z-10 hover:border-indigo-500/20 transition-all duration-300">
            <div className="absolute top-6 right-6 font-mono font-extrabold text-5xl text-slate-800/60 leading-none">
              01
            </div>
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 shadow-inner">
              <Upload className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">Input Your Markdown</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Provide your Markdown content inside our smart editor. Paste code blocks, headers, quotes, or deep reference tags directly from Obsidian.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-slate-900/40 border border-slate-850 rounded-2xl p-6.5 relative z-10 hover:border-indigo-500/20 transition-all duration-300">
            <div className="absolute top-6 right-6 font-mono font-extrabold text-5xl text-slate-800/60 leading-none">
              02
            </div>
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-6 shadow-inner">
              <Play className="w-5 h-5 fill-violet-400/20" />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">Configure Target Feed</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Select Blog, social Twitter Thread, professional LinkedIn update, or Substack Mail layout. Fmttr AI reshapes headings and content boundaries correctly.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-slate-900/40 border border-slate-850 rounded-2xl p-6.5 relative z-10 hover:border-indigo-500/20 transition-all duration-300">
            <div className="absolute top-6 right-6 font-mono font-extrabold text-5xl text-slate-800/60 leading-none">
              03
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 shadow-inner">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">Copy & Distribute</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Copy complete output snippets or publish directly to Ghost / Buffer APIs with a single secure dashboard click. Done in seconds.
            </p>
          </div>

        </div>

        {/* Action Button */}
        <div className="text-center mt-12">
          <button
            id="how-it-works-try"
            onClick={() => scrollTo("fmttr-playground")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-indigo-600/20 group cursor-pointer"
          >
            Acknowledge Step Rules & Launch Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </button>
        </div>

      </div>
    </section>
  );
}
