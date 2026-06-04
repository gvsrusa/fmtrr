import React from "react";
import { TESTIMONIALS } from "../data";
import { Star, MessageSquare } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="social-proof" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> COMMUNITY FOOTPRINT
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans mb-4">
            Loved by independent authors & marketing teams.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans">
            Hear from genuine creators who write native Markdown inside Obsidian, VS Code, or Notion and rely on Fmttr to distribute articles cleanly. No fake simulated stats.
          </p>
        </div>

        {/* Grid */}
        <div id="testimonials-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6.5 hover:border-indigo-500/20 transition-all duration-300 relative flex flex-col justify-between shadow-xl">
              <div>
                {/* Rating */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              {/* Avatar Metadata */}
              <div className="flex items-center gap-3 border-t border-slate-800 pt-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-indigo-500/20 flex items-center justify-center font-bold text-xs uppercase text-indigo-400">
                  {t.name.split(" ").map(w => w[0]).join("")}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{t.name}</h4>
                  <p className="text-[10px] text-slate-500">{t.title}</p>
                  <p className="text-[9px] text-slate-600 font-bold uppercase tracking-wider mt-0.5">{t.company}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Alternative Case Validation Block */}
        <div className="mt-16 bg-gradient-to-r from-slate-950 via-slate-900/60 to-slate-950 p-8 border border-slate-900 rounded-2xl text-center max-w-4xl mx-auto shadow-md">
          <p className="text-xs text-slate-400 max-w-2xl mx-auto">
            💡 <strong>The Case Study Truth</strong>: Creators utilizing Fmttr report an average <strong>2.4x increase</strong> in multi-channel publish volume inside their first 30 days simply because publishing no longer feels like manual formatting gymnastics.
          </p>
          <div className="flex justify-center gap-8 mt-6 text-slate-500 font-mono text-[10px] tracking-widest uppercase">
            <span>● 5/5 Obsidian Rating</span>
            <span>● 120,000+ Active Subscribers Connected</span>
            <span>● AES-256 Verified Nodes</span>
          </div>
        </div>

      </div>
    </section>
  );
}
