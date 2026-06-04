import React from "react";
import { AlertCircle, ArrowRight, ShieldAlert, Sparkles, Clock, Copy, Trash2 } from "lucide-react";

export default function ProblemSection() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pain-points" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="absolute top-1/2 left-10 w-[200px] h-[200px] bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
            <AlertCircle className="w-3.5 h-3.5" /> THE PUBLISHING TAX
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans mb-4">
            You are a writer, not a manual formatting robot.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans">
            Writing your premium content finishes in hours. Then, the real grunt work begins. Standard copy & pasting ruins heading structures, drops affiliate links, and mumbles professional layouts.
          </p>
        </div>

        {/* Pain points grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1 */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6.5 hover:border-rose-500/30 transition duration-300">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-5">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">3+ Hours Wasted Reformatting</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-sans">
              To go from Obsidian/Markdown to Ghost, Substack, LinkedIn, and X Threads, you have to split paragraphs, rewrite header hierarchies, and check limit rules manually every single week.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6.5 hover:border-rose-500/30 transition duration-300">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-5">
              <Copy className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">Shattered Styles & Broken Links</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-sans">
              Normal copy-paste mumbles code snippets, destroys image embeds, and drops styling blocks. Formatting that looks clean in your editor arrives mangled in the active publisher fields.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6.5 hover:border-rose-500/30 transition duration-300">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-5">
              <Trash2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">Friction Breeds Creative Fatigue</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-sans">
              When distribution feels like an exhausting technical chore, you stop publishing actively. Your ideas sit trapped in offline databases simply because reformatting details are too painful.
            </p>
          </div>

        </div>

        {/* Visual Problem Representation */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden p-8 flex flex-col lg:flex-row items-center gap-8 shadow-xl">
          <div className="flex-1 lg:max-w-md">
            <h4 className="text-xl font-bold text-slate-200 mb-3 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-400" /> The Traditional Distribution Mess
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed font-sans mb-4">
              Here is how traditional distribution models bleed hours of creator velocity. One master draft requires four manual translation workflows before you can confidently hit publish.
            </p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                <strong>Substack</strong>: Redundant copy-pasting & scrambling headers.
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                <strong>Twitter</strong>: Truncating into 280-char fragments.
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                <strong>LinkedIn</strong>: Finding hook placements & custom hashtags.
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                <strong>Ghost Blogs</strong>: Redoing the meta description & slugs manually.
              </li>
            </ul>
          </div>

          <div className="flex-1 w-full bg-slate-950 p-6 border border-slate-800/80 rounded-xl max-h-[220px] overflow-hidden relative">
            <span className="absolute top-3 right-3 text-[10px] font-mono text-rose-400/80 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 uppercase tracking-widest font-bold">
              Before Fmttr
            </span>
            <div className="space-y-3 opacity-60 font-mono text-[11px] leading-relaxed select-none">
              <p className="text-slate-500"># Markdown Header - Compounding Habits [MANGLED IN FEEDS]</p>
              <p className="text-slate-500">// Header 2 converts to unstyled normal text block on standard copy-paste ...</p>
              <p className="text-rose-400/80 bg-rose-500/5 p-2 rounded border border-rose-500/10">❌ [Substack Error]: Header Level 1 tags are not supported in nested layouts.</p>
              <p className="text-rose-400/80 bg-rose-500/5 p-2 rounded border border-rose-500/10">❌ [Twitter/X Error]: Output exceeds 280 characters by 420 chars (Tweet 1/1).</p>
            </div>
            
            {/* CTA Overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent pt-12 pb-4 text-center">
              <button 
                id="btn-transition-to-playground"
                onClick={() => scrollTo("fmttr-playground")}
                className="inline-flex items-center gap-1 text-slate-100 hover:text-indigo-400 font-bold text-xs transition underline decoration-indigo-500/30"
              >
                Let's fix this mess now. Click to Convert Markdown in the Playgroond <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
