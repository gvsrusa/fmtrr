import React, { useState } from "react";
import { FAQS } from "../data";
import { HelpCircle, ChevronDown, ChevronUp, Mail, AlertCircle } from "lucide-react";
import SupportForm from "./SupportForm";

export default function FAQSection() {
  const [openIds, setOpenIds] = useState<string[]>([FAQS[0].id]);
  const [showInlineSupport, setShowInlineSupport] = useState(false);

  const toggleFaq = (id: string) => {
    if (openIds.includes(id)) {
      setOpenIds(openIds.filter(item => item !== id));
    } else {
      setOpenIds([...openIds, id]);
    }
  };

  return (
    <section id="faq" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="absolute top-1/2 left-10 w-[200px] h-[200px] bg-indigo-500/5 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 text-indigo-400 border border-slate-800 text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" /> COMMON QUESTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 font-sans mb-4">
            Addressing Objections Head-On.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans">
            We understand creators have high bars for software tools and authentication. Here is what technical founders ask us.
          </p>
        </div>

        {/* FAQs List Accordion */}
        <div className="space-y-4 max-w-3xl mx-auto mb-12">
          {FAQS.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div 
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="bg-slate-900/30 border border-slate-850 rounded-2xl overflow-hidden transition-all duration-300 hover:border-slate-800"
              >
                {/* Header Toggle Click */}
                <button
                  id={`faq-toggle-btn-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between text-slate-200 font-bold hover:text-white transition gap-4"
                >
                  <span className="text-sm sm:text-base font-sans">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-indigo-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                  )}
                </button>

                {/* Answer block */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-400 font-sans leading-relaxed border-t border-slate-900/40">
                    <p>{faq.answer}</p>
                    <div className="mt-3 text-[10px] uppercase font-mono tracking-wider text-slate-600 font-semibold flex items-center gap-2">
                      <span>Category: {faq.category}</span>
                      <span>● Verified Answer</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ Support Note with Inline Toggler */}
        {!showInlineSupport ? (
          <div className="text-center bg-slate-900/30 py-6 px-6 border border-slate-900 max-w-xl mx-auto rounded-2xl shadow-lg transition duration-200 hover:border-slate-800">
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Have a different customization or billing question? We're active 24/7/365 to unblock your content flow.
            </p>
            <button
              id="faq-open-support-btn"
              onClick={() => setShowInlineSupport(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 hover:text-indigo-300 border border-indigo-500/20 text-xs font-bold rounded-xl transition"
            >
              <Mail className="w-4 h-4" /> Open Creator Support Ticket
            </button>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-slate-900/80 p-1 border border-slate-800 rounded-2xl shadow-xl animate-fadeIn">
            <SupportForm isModal={false} />
            <div className="px-6 pb-6 text-center">
              <button
                id="faq-close-support-btn"
                onClick={() => setShowInlineSupport(false)}
                className="text-xs text-slate-500 hover:text-slate-300 font-bold underline transition"
              >
                Collapse Support Form
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
