import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Navbar() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center font-black text-white tracking-tighter text-sm">
              fm
            </div>
            <span className="text-xl font-extrabold text-slate-100 tracking-tight font-sans">
              Fmttr<span className="text-indigo-500">.</span>
            </span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-400">
            <button id="nav-problem" onClick={() => scrollTo("pain-points")} className="hover:text-slate-200 transition">The Pain</button>
            <button id="nav-howitworks" onClick={() => scrollTo("how-it-works")} className="hover:text-slate-200 transition">How It Works</button>
            <button id="nav-features" onClick={() => scrollTo("features-benefits")} className="hover:text-slate-200 transition">Features</button>
            <button id="nav-social" onClick={() => scrollTo("social-proof")} className="hover:text-slate-200 transition">Testimonials</button>
            <button id="nav-pricing" onClick={() => scrollTo("pricing")} className="hover:text-slate-200 transition font-bold text-indigo-400 hover:text-indigo-300">Pricing</button>
            <button id="nav-faq" onClick={() => scrollTo("faq")} className="hover:text-slate-200 transition">FAQ</button>
          </div>

          {/* CTA Group */}
          <div className="flex items-center gap-4">
            <button
              id="nav-play-btn"
              onClick={() => scrollTo("fmttr-playground")}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 rounded-lg hover:text-white hover:bg-slate-800 transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Try Transformer
            </button>
            <button
              id="nav-primary-cta"
              onClick={() => scrollTo("pricing")}
              className="flex items-center gap-1.5 px-4.5 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/20 active:scale-98"
            >
              Start Publishing
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
