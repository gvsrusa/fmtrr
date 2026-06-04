import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, Mail } from "lucide-react";

export default function FinalCTA() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="final-cta" className="py-24 bg-slate-950 relative border-t border-slate-900 overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header */}
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-indigo-500/5 text-indigo-400 border border-indigo-505/20 text-xs font-semibold rounded-full uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5 fill-indigo-400/10 animate-pulse" /> START RECOVERING YOUR SUNDAYS
        </span>
        
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 font-sans leading-[1.1] mb-6">
          Ready to put your content distribution on autopilot?
        </h2>
        
        <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed font-sans">
          One markdown file. All connected destination feeds. Correct layouts, headings, and character counters. Start publishing now.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-10">
          <button
            id="final-cta-btn"
            onClick={() => scrollTo("pricing")}
            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 group active:scale-98"
          >
            Stop Reformatting. Select Your Plan <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </button>
          <button
            id="final-cta-try-btn"
            onClick={() => scrollTo("fmttr-playground")}
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 rounded-xl text-sm font-bold transition flex items-center justify-center gap-1.5"
          >
            Test Interactive Editor Live
          </button>
        </div>

        {/* Risk Reversals */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-slate-500 font-semibold font-sans">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> 14-Day Full Refund Guarantee
          </span>
          <span className="flex items-center gap-1">
            <Mail className="w-4 h-4 text-indigo-400" /> Active Creator Community Support
          </span>
          <span className="flex items-center gap-1">
            🔒 Fully Encrypted Key Vaults
          </span>
        </div>

      </div>
    </section>
  );
}
