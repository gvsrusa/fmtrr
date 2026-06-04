import React from "react";
import { TRUST_PLATFORM_LOGOS } from "../data";
import { 
  Award, 
  Users, 
  Hourglass, 
  BookOpen, 
  Twitter, 
  Linkedin, 
  Square,
  Bookmark,
  Hexagon,
  Ghost
} from "lucide-react";

export default function TrustIndicators() {
  const renderLogos = (name: string) => {
    const classStr = "w-5 h-5 text-slate-500 mr-1.5 group-hover:text-indigo-400 transition";
    switch (name) {
      case "Obsidian": return <Hexagon className={classStr} />;
      case "Ghost Blog": return <Ghost className={classStr} />;
      case "Substack": return <Bookmark className={classStr} />;
      case "Twitter/X": return <Twitter className={classStr} />;
      case "LinkedIn": return <Linkedin className={classStr} />;
      case "Notion": return <Square className={classStr} />;
      default: return null;
    }
  };

  return (
    <section id="trust-indicators" className="bg-slate-950/40 border-y border-slate-900/60 py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Logos carousel header */}
        <div className="text-center mb-8">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            Semantic Integration Partners & Destination Feeds
          </p>
        </div>

        {/* Brand Logos Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 mb-12 opacity-80">
          {TRUST_PLATFORM_LOGOS.map((logo, idx) => (
            <div key={idx} className="flex items-center text-slate-400 hover:text-indigo-400 group transition cursor-pointer">
              {renderLogos(logo.name)}
              <span className="text-xs font-bold tracking-tight">{logo.name}</span>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div id="trust-stats-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-slate-900/80">
          
          {/* Stat 1 */}
          <div className="text-center md:text-left flex flex-col md:flex-row items-center gap-4 px-4">
            <div className="p-3.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-slate-100 font-mono tracking-tight">8,240+</p>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">Creators actively publishing</p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="text-center md:text-left flex flex-col md:flex-row items-center gap-4 px-4">
            <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-slate-100 font-mono tracking-tight">2.1M+</p>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">Posts formatted & published</p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="text-center md:text-left flex flex-col md:flex-row items-center gap-4 px-4">
            <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl">
              <Hourglass className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-slate-100 font-mono tracking-tight">18,500+</p>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">Manual distribution hours saved</p>
            </div>
          </div>

        </div>

        {/* Testimonial Quote Indicator */}
        <div className="mt-12 text-center max-w-2xl mx-auto px-4 bg-slate-900/25 py-4 border border-slate-900/40 rounded-xl">
          <p className="text-xs font-medium italic text-slate-300">
            "Fmttr fits effortlessly into my writing stack. My Obsidian files arrive cleanly formatted directly inside Ghost and social grids. Perfect execution."
          </p>
          <p className="text-[10px] text-slate-500 font-bold mt-2 font-mono uppercase tracking-wider">
            — Marcus Aurel, Solopreneur Author
          </p>
        </div>

      </div>
    </section>
  );
}
