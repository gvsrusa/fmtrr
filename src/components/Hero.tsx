import React from "react";
import Playground from "./Playground";
import { Sparkles, ArrowRight, Zap, CheckCircle } from "lucide-react";

export default function Hero() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative pt-28 pb-16 bg-slate-950 overflow-hidden">
      {/* Background gradients for design depth */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column Text details */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full uppercase tracking-wider mb-6">
              <Zap className="w-3.5 h-3.5 fill-indigo-400/20" /> Write Once, Distribute Everyone
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 font-sans leading-[1.1] mb-6">
              Write Clean <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300">Markdown</span>.<br />
              Publish Everywhere.
            </h1>
            
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 font-sans">
              Stop bleeding hours manually formatting your Obsidian notes etc into viral X/Twitter threads, Substack mailers, and LinkedIn updates. Fmttr maps your heading hierarchies and character limits instantly using custom AI translation rules.
            </p>

            {/* CTA Elements */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <button
                id="btn-hero-cta"
                onClick={() => scrollTo("pricing")}
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 group active:scale-98"
              >
                Stop Formatting. Start Publishing
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition" />
              </button>
              <button
                id="btn-hero-try"
                onClick={() => scrollTo("fmttr-playground")}
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 hover:text-white rounded-xl font-bold transition flex items-center justify-center gap-1.5"
              >
                Try the Demoware Editor
              </button>
            </div>

            {/* Social Proof Element */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-xs text-slate-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center font-bold text-[9px] text-indigo-400">
                    {["JD", "M", "S", "KC"][i-1]}
                  </div>
                ))}
              </div>
              <div className="text-center lg:text-left">
                <p className="font-semibold text-slate-300 flex items-center gap-1 justify-center lg:justify-start">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/10" />
                  Loved by 8,240+ Creators
                </p>
                <p>Obsidian native, Indie Hackers, & Technical Founders</p>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Playground */}
          <div className="lg:col-span-7 w-full">
            <Playground />
          </div>

        </div>
      </div>
    </section>
  );
}
