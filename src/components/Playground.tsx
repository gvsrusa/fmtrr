import React, { useState } from "react";
import { CHANNELS } from "../data";
import { PublishChannel } from "../types";
import { 
  Sparkles, 
  Copy, 
  Check, 
  FileText, 
  RefreshCw, 
  Quote, 
  List, 
  Heading, 
  BookOpen, 
  Twitter, 
  Linkedin, 
  Mail 
} from "lucide-react";

export default function Playground() {
  const [selectedChannel, setSelectedChannel] = useState<PublishChannel>("ghost");
  const [markdownInput, setMarkdownInput] = useState<string>(CHANNELS[0].sampleInput);
  const [transformedOutput, setTransformedOutput] = useState<string>("");
  const [isTransforming, setIsTransforming] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string>("");

  const handleChannelSelect = (channel: PublishChannel) => {
    setSelectedChannel(channel);
    // Find matching sample to load if current content is a default
    const currentChannelObj = CHANNELS.find(c => c.id === selectedChannel);
    if (!markdownInput || (currentChannelObj && markdownInput === currentChannelObj.sampleInput)) {
      const nextChannelObj = CHANNELS.find(c => c.id === channel);
      if (nextChannelObj) {
        setMarkdownInput(nextChannelObj.sampleInput);
      }
    }
    setTransformedOutput("");
    setErrorText("");
  };

  const handleInsertTag = (tagType: "h1" | "h2" | "bullet" | "quote") => {
    let tag = "";
    if (tagType === "h1") tag = "# Brand New Headline\n";
    if (tagType === "h2") tag = "## Subsection Title\n";
    if (tagType === "bullet") tag = "- Bulleted insight point\n";
    if (tagType === "quote") tag = "> \"A compelling insight quote here\"\n";

    setMarkdownInput(prev => prev + "\n" + tag);
  };

  const loadSample = () => {
    const currentChannelObj = CHANNELS.find(c => c.id === selectedChannel);
    if (currentChannelObj) {
      setMarkdownInput(currentChannelObj.sampleInput);
      setTransformedOutput("");
      setErrorText("");
    }
  };

  const handleTransform = async () => {
    if (!markdownInput.trim()) {
      setErrorText("Please write or paste some Markdown first.");
      return;
    }

    setIsTransforming(true);
    setErrorText("");
    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          markdown: markdownInput,
          channel: selectedChannel,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to transform content. Please check API configuration.");
      }

      setTransformedOutput(data.output);
    } catch (err: any) {
      setErrorText(err.message || "An unexpected error occurred during connection.");
    } finally {
      setIsTransforming(false);
    }
  };

  const handleCopy = () => {
    if (!transformedOutput) return;
    navigator.clipboard.writeText(transformedOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderChannelIcon = (id: PublishChannel, className: string = "w-5 h-5") => {
    switch (id) {
      case "ghost": return <BookOpen className={className} />;
      case "twitter_thread": return <Twitter className={className} />;
      case "linkedin": return <Linkedin className={className} />;
      case "newsletter": return <Mail className={className} />;
    }
  };

  return (
    <div id="fmttr-playground" className="w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Upper Action Bar */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Live Demoware
          </span>
          <h3 className="text-lg font-bold text-slate-100">Fmttr Channel Transformer</h3>
          <p className="text-xs text-slate-400">Write once in Markdown, convert instantly using our real-time AI API</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CHANNELS.map((ch) => (
            <button
              key={ch.id}
              id={`channel-btn-${ch.id}`}
              onClick={() => handleChannelSelect(ch.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition class-channel-btn ${
                selectedChannel === ch.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "bg-slate-900 text-slate-400 hover:text-slate-100 hover:bg-slate-800 border border-slate-800"
              }`}
            >
              {renderChannelIcon(ch.id, "w-4.5 h-4.5")}
              <span className="hidden sm:inline">
                {ch.id === "ghost" ? "Blog" : ch.id === "twitter_thread" ? "X Thread" : ch.id === "linkedin" ? "LinkedIn" : "Newsletter"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Editor & Preview Side-By-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-800 min-h-[460px]">
        {/* Input Column */}
        <div className="flex flex-col p-6 bg-slate-900/60">
          <div className="flex items-center justify-between mb-3 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-indigo-400" /> Source Markdown Editor
            </span>
            <div className="flex gap-2">
              <button 
                id="btn-insert-h1"
                onClick={() => handleInsertTag("h1")} 
                className="hover:text-white p-1 rounded hover:bg-slate-800 title='H1 Heading'"
              >
                <Heading className="w-3.5 h-3.5" />
              </button>
              <button 
                id="btn-insert-bullet"
                onClick={() => handleInsertTag("bullet")} 
                className="hover:text-white p-1 rounded hover:bg-slate-800 title='Bullet List'"
              >
                <List className="w-3.5 h-3.5" />
              </button>
              <button 
                id="btn-insert-quote"
                onClick={() => handleInsertTag("quote")} 
                className="hover:text-white p-1 rounded hover:bg-slate-800 title='Quote Block'"
              >
                <Quote className="w-3.5 h-3.5" />
              </button>
              <span className="text-slate-700">|</span>
              <button
                id="btn-load-sample"
                onClick={loadSample}
                className="text-indigo-400 hover:text-indigo-300 font-semibold"
              >
                Restore Default Sample
              </button>
            </div>
          </div>

          <textarea
            id="editor-textarea"
            value={markdownInput}
            onChange={(e) => setMarkdownInput(e.target.value)}
            className="w-full flex-grow min-h-[280px] bg-slate-950 text-slate-200 p-4 border border-slate-800 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none font-mono text-sm leading-relaxed resize-none"
            placeholder={CHANNELS.find(c => c.id === selectedChannel)?.placeholder || "Type raw markdown here..."}
          />

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              Character Count: <span className="font-mono text-slate-300 font-semibold">{markdownInput.length}</span> chars
            </p>
            <button
              id="btn-transform"
              onClick={handleTransform}
              disabled={isTransforming}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 disabled:from-indigo-600/40 disabled:to-violet-700/40 text-sm font-semibold rounded-xl text-white transition shadow-lg shadow-indigo-500/20 active:scale-98"
            >
              {isTransforming ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  Formatting with Fmttr AI...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300/30" />
                  Format for {CHANNELS.find(c => c.id === selectedChannel)?.name.replace("...", "") || "Channel"}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Column */}
        <div className="flex flex-col p-6 bg-slate-950/80 justify-between relative min-h-[340px]">
          <div>
            <div className="flex items-center justify-between mb-3 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1.5 capitalize text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                {renderChannelIcon(selectedChannel, "w-3.5 h-3.5")}
                Target Output: {selectedChannel.replace("_", " ")}
              </span>
              {transformedOutput && (
                <button
                  id="btn-copy-output"
                  onClick={handleCopy}
                  className="flex items-center gap-1 hover:text-white transition bg-slate-900 border border-slate-800 px-2 py-1 rounded-md text-xs"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Copy</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {errorText && (
              <div id="playground-error" className="p-4 mb-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs rounded-xl">
                {errorText}
              </div>
            )}

            {!transformedOutput && !isTransforming && !errorText && (
              <div id="output-placeholder" className="flex flex-col items-center justify-center py-20 text-center">
                <div className="p-3 bg-slate-900/60 rounded-full mb-3 text-slate-600 border border-slate-800/80">
                  {renderChannelIcon(selectedChannel, "w-8 h-8")}
                </div>
                <h4 className="text-slate-300 font-bold text-sm">Preview Awaiting Magic</h4>
                <p className="text-xs text-slate-500 max-w-sm mt-1 px-4">
                  {CHANNELS.find(c => c.id === selectedChannel)?.limitDesc} Click the transform button on the left.
                </p>
              </div>
            )}

            {isTransforming && (
              <div id="output-loading" className="flex flex-col items-center justify-center py-20 text-center">
                <RefreshCw className="w-8 h-8 animate-spin text-indigo-400 mb-3" />
                <h4 className="text-slate-300 font-bold text-sm">Transforming Your Content...</h4>
                <p className="text-xs text-slate-500 max-w-sm mt-1">
                  Gemini API is reshaping markdown heading levels and platform character rules in the background.
                </p>
              </div>
            )}

            {transformedOutput && !isTransforming && (
              <div id="transformed-markdown-output" className="rounded-xl overflow-hidden border border-slate-800 shadow-inner">
                {selectedChannel === "twitter_thread" ? (
                  /* Display Twitter thread preview in realistic tweet cards */
                  <div className="space-y-3 bg-slate-950 p-1">
                    {transformedOutput.split("---").map((tweetText, idx) => {
                      const trimmedStr = tweetText.trim();
                      if (!trimmedStr) return null;
                      return (
                        <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800/80 text-sm hover:border-indigo-500/20 transition">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-400">
                              FT
                            </div>
                            <span className="font-bold text-slate-200 text-xs">Fmttr Preview</span>
                            <span className="text-xs text-slate-500">@fmttr_io</span>
                          </div>
                          <p className="text-slate-300 font-sans leading-relaxed whitespace-pre-wrap">{trimmedStr}</p>
                          <div className="mt-3 flex gap-4 text-xs text-slate-600 font-mono">
                            <span>💬 24</span>
                            <span>🔄 43</span>
                            <span>❤️ 312</span>
                            <span className="ml-auto text-indigo-400/80 font-bold uppercase tracking-widest text-[9px] bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">
                              Tweet {idx + 1}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* Standard formatting view */
                  <pre className="bg-slate-950 text-slate-300 p-4 border border-slate-800 rounded-xl font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-[340px]">
                    {transformedOutput}
                  </pre>
                )}
              </div>
            )}
          </div>

          {/* Quick channel tips & indicators */}
          {transformedOutput && !isTransforming && (
            <div className="mt-4 pt-4 border-t border-slate-900 flex justify-between items-center text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Complete Conversion Done
              </span>
              <span>
                Formatted Chars: <strong className="font-mono text-slate-400">{transformedOutput.length}</strong>
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
