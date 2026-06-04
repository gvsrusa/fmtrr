import React from "react";
import { PRICING_PLANS } from "../data";
import { Check, Flame, ShieldCheck, BadgePercent } from "lucide-react";

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-slate-900/40 relative border-t border-slate-900">
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
            <BadgePercent className="w-3.5 h-3.5 text-emerald-400" /> STRAIGHTFORWARD PLANS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans mb-4">
            Transparent pricing for solo writers & scale squads.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans font-medium">
            Stop losing 4 hours a week on formatting. Recover your creative momentum today. Choose a tier that matches your publishing frequency.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.badge === "Most Popular";
            return (
              <div 
                key={plan.id}
                className={`rounded-2xl p-6.5 relative flex flex-col justify-between transition-all duration-300 ${
                  isPopular 
                    ? "bg-slate-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-102 lg:scale-105 z-10" 
                    : "bg-slate-950/80 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/60"
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-3 py-1 bg-indigo-500 text-white text-[10px] font-extrabold rounded-full uppercase tracking-widest leading-none shadow-md">
                    <Flame className="w-3 h-3 fill-white" /> {plan.badge}
                  </span>
                )}

                <div>
                  {/* Plan Names */}
                  <h3 className="text-lg font-extrabold text-slate-100 mb-1">{plan.name}</h3>
                  <p className="text-[11px] text-slate-500 mb-4">{plan.description}</p>
                  
                  {/* Goal Metadata */}
                  <span className="inline-block text-[9px] font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20 uppercase tracking-widest mb-6">
                    {plan.bestFor}
                  </span>

                  {/* Price info layout */}
                  <div className="mb-6 flex items-baseline gap-1.5 border-b border-slate-900 pb-6">
                    <span className="text-3xl font-black text-slate-100 font-mono">${plan.price}</span>
                    <span className="text-xs text-slate-500">/ {plan.period}</span>
                  </div>

                  {/* Features Bullets */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 font-sans leading-relaxed">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing CTA Button details */}
                <div>
                  <button
                    id={`pricing-plan-${plan.id}-btn`}
                    onClick={() => {
                      alert(`Thank you for choosing ${plan.name}! This landing page has been created to show you high-converting कॉपी, styles, and a real interactive demoware. Fmttr Version 1 beta keys are arriving in your mailbox!`);
                    }}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition duration-200 cursor-pointer text-center ${
                      isPopular 
                        ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/30" 
                        : "bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
                    }`}
                  >
                    {plan.ctaText}
                  </button>
                  <p className="text-[9px] text-slate-600 text-center mt-2 flex items-center justify-center gap-1 font-sans">
                    <ShieldCheck className="w-3.5 h-3.5" /> Secure SSL encrypt lines
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Secure Guarantee Strip */}
        <div className="mt-16 text-center max-w-xl mx-auto px-4">
          <p className="text-xs text-slate-500 leading-relaxed font-sans">
            🔒 <strong>Risk Reversal Commitment</strong>: Want to cancel or switch plans? Send us an email inside your first 14 days and we'll instantly refund your card. No awkward phone calls. No questions asked.
          </p>
        </div>

      </div>
    </section>
  );
}
