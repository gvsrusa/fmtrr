import React, { useState } from "react";
import { Mail, ShieldCheck, HelpCircle } from "lucide-react";
import SupportForm from "./SupportForm";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-500 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Metadata */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4 font-bold text-lg text-slate-200 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center font-black text-white text-[10px] tracking-tighter">
                fm
              </div>
              <span>Fmttr<span className="text-indigo-500">.</span></span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-sm mb-4">
              Write clean, high-performing native markdown once and convert it instantly for blogs, newsletters, Twitter threads, and LinkedIn professional feeds using customized AI algorithms.
            </p>
            <p className="text-slate-600">
              © {currentYear} Fmttr Global Inc.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-slate-400 font-bold uppercase tracking-wider mb-4 text-[10px]">Product Engine</h4>
            <ul className="space-y-2 font-medium">
              <li><button onClick={() => scrollTo("fmttr-playground")} className="hover:text-slate-300 transition">Interactive Playground</button></li>
              <li><button onClick={() => scrollTo("features-benefits")} className="hover:text-slate-300 transition">Core Features</button></li>
              <li><button onClick={() => scrollTo("pricing")} className="hover:text-slate-300 transition">Publishing Pricing</button></li>
              <li><button onClick={() => scrollTo("faq")} className="hover:text-slate-300 transition">Common Questions</button></li>
            </ul>
          </div>

          {/* Use cases */}
          <div>
            <h4 className="text-slate-400 font-bold uppercase tracking-wider mb-4 text-[10px]">Destination Feeds</h4>
            <ul className="space-y-2 font-medium">
              <li><button onClick={() => scrollTo("fmttr-playground")} className="hover:text-amber-400 transition">Ghost Blog Formatter</button></li>
              <li><button onClick={() => scrollTo("fmttr-playground")} className="hover:text-sky-400 transition">Twitter Social Thread</button></li>
              <li><button onClick={() => scrollTo("fmttr-playground")} className="hover:text-blue-400 transition">LinkedIn Feed Optimizer</button></li>
              <li><button onClick={() => scrollTo("fmttr-playground")} className="hover:text-rose-400 transition">Substack Email Newsletter</button></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-slate-400 font-bold uppercase tracking-wider mb-4 text-[10px]">Creator Support</h4>
            <ul className="space-y-3 font-medium">
              <li 
                id="footer-email-item" 
                onClick={() => setIsSupportOpen(true)}
                className="flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 font-bold transition cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" /> Launch Help Desk Request
              </li>
              <li id="footer-address-item" className="text-slate-600 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-slate-700" /> Support Desk Active: 24/7
              </li>
              <li className="flex items-center gap-1.5 text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> AES-256 Vault Encrypted
              </li>
            </ul>
          </div>

        </div>

        {/* Footer bottom terms details */}
        <div className="border-t border-slate-900/60 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 font-medium">
          <div className="flex gap-4 mb-4 sm:mb-0">
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Fmttr Terms of Service. Built for premium authors."); }} className="hover:text-slate-400 transition">Terms of Service</a>
            <span>●</span>
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Fmttr Privacy Agreement. No credential logs are retained."); }} className="hover:text-slate-400 transition">Privacy Agreement</a>
            <span>●</span>
            <a href="#" onClick={(e) => { e.preventDefault(); alert("Fmttr Security Auditing. Keys are refreshed securely."); }} className="hover:text-slate-400 transition">Security Information</a>
          </div>
          <div>
            <span className="text-slate-500">Built for the Global Creator Economy</span>
          </div>
        </div>

      </div>

      {/* Support Form Modal Overlay */}
      {isSupportOpen && (
        <div id="support-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative block">
            <div className="p-6">
              <SupportForm isModal={true} onClose={() => setIsSupportOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
