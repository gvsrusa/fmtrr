import React, { useState } from "react";
import { Sparkles, Mail, Send, CheckCircle2, Shield, X, HelpCircle, FileText } from "lucide-react";

interface SupportFormProps {
  onClose?: () => void;
  isModal?: boolean;
}

export default function SupportForm({ onClose, isModal = false }: SupportFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "general",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please complete all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate direct network post
    setTimeout(() => {
      const generatedTicket = "FMTTR-" + Math.floor(1000 + Math.random() * 9000);
      setTicketNumber(generatedTicket);
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      topic: "general",
      message: "",
    });
    setSubmitted(false);
  };

  return (
    <div className={`text-slate-100 ${isModal ? "" : "w-full bg-slate-900 border border-slate-800 rounded-2xl p-6.5 shadow-xl"}`}>
      {/* Form Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">Contact Creator Support</h3>
            <p className="text-xs text-slate-400">Response average: under 2 hours</p>
          </div>
        </div>
        {isModal && onClose && (
          <button 
            id="close-support-modal-btn"
            onClick={onClose} 
            className="text-slate-500 hover:text-slate-300 p-1.5 hover:bg-slate-800 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4 font-sans">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name Input */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Your Name <span className="text-indigo-400">*</span></label>
              <input
                type="text"
                required
                placeholder="Marcus Aurel"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Email Address <span className="text-indigo-400">*</span></label>
              <input
                type="email"
                required
                placeholder="marcus@substack.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Topic Select */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Help Category</label>
            <select
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            >
              <option value="general">General Support / Question</option>
              <option value="integration">Request Custom Integration (e.g. Beehiiv, Maven)</option>
              <option value="billing">Billing or Subscription Help</option>
              <option value="suggestion">Aesthetic or Feature Feedback</option>
            </select>
          </div>

          {/* Message Textarea */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Your Message <span className="text-indigo-400">*</span></label>
            <textarea
              required
              rows={4}
              placeholder="Tell us what you are trying to customize or if you run into any formatting issues with specific markdown editors like Obsidian..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none leading-relaxed"
            />
          </div>

          {/* submit action */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-[10px] text-slate-500 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-emerald-500" /> Fully secure SSL encrypted ticket line
            </p>
            <button
              id="submit-support-btn"
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition active:scale-98 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              {isSubmitting ? "Submitting Securely..." : "Submit Support Ticket"}
            </button>
          </div>
        </form>
      ) : (
        /* Success Screen */
        <div className="text-center py-6 font-sans">
          <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h4 className="text-base font-extrabold text-slate-100">Ticket Submitted Successfully!</h4>
          <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
            Your secure request has been successfully queued in our support network. We are reviewing your submission immediately.
          </p>

          <div className="my-6 bg-slate-950 p-3 rounded-xl border border-slate-850 max-w-xs mx-auto">
            <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider mb-1">Your Ticket Reference ID</span>
            <span id="ticket-reference-id" className="font-mono text-sm font-black text-indigo-400 uppercase tracking-widest">{ticketNumber}</span>
          </div>

          <p className="text-[11px] text-slate-500 mb-6">A confirmation message has been dispatched to {formData.email}.</p>

          <div className="flex justify-center gap-3">
            <button
              id="reset-support-btn"
              onClick={resetForm}
              className="px-4 py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 text-xs font-bold rounded-lg transition"
            >
              Submit Another Message
            </button>
            {isModal && onClose && (
              <button
                id="close-support-success-btn"
                onClick={onClose}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition"
              >
                Close Window
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
