
import React from 'react';
import { Copy, Share2, Download, FileText, CheckCircle2 } from 'lucide-react';
import { NoteData } from '../types';
import { downloadAsTxt, copyToClipboard } from '../utils/helpers';

interface NoteDisplayProps {
  notes: NoteData;
}

export const NoteDisplay: React.FC<NoteDisplayProps> = ({ notes }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(notes);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: notes.title,
          text: `Check out these AI-generated notes for: ${notes.title}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled or failed');
      }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl">
        {/* Header/Actions */}
        <div className="p-6 border-b border-white/5 flex flex-wrap items-center justify-between gap-4 bg-white/5">
          <h2 className="text-xl md:text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            {notes.title}
          </h2>
          <div className="flex items-center gap-2 no-print">
            <button 
                onClick={handleCopy}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors group relative"
                title="Copy to Clipboard"
            >
              {copied ? <CheckCircle2 className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-slate-400" />}
              {copied && <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs bg-green-500 px-2 py-1 rounded">Copied!</span>}
            </button>
            <button 
                onClick={handleShare}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                title="Share"
            >
              <Share2 className="w-5 h-5 text-slate-400" />
            </button>
            <button 
                onClick={() => downloadAsTxt(notes)}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                title="Download as TXT"
            >
              <Download className="w-5 h-5 text-slate-400" />
            </button>
            <button 
                onClick={() => window.print()}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                title="Export as PDF"
            >
              <FileText className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-10 space-y-10 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {/* Summary Section */}
          <section className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider">
              Executive Summary
            </div>
            <p className="text-lg text-slate-300 leading-relaxed italic">
              "{notes.summary}"
            </p>
          </section>

          {/* Key Takeaways */}
          <section className="space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-6 bg-purple-500 rounded-full"></span>
              Key Takeaways
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {notes.keyTakeaways.map((point, i) => (
                <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex gap-3 items-start">
                  <div className="mt-1 w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 text-xs font-bold">
                    {i + 1}
                  </div>
                  <p className="text-slate-300 text-sm leading-snug">{point}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Detailed Content */}
          <div className="space-y-8">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
              Comprehensive Analysis
            </h3>
            {notes.detailedNotes.map((section, i) => (
              <div key={i} className="space-y-3 group">
                <h4 className="text-blue-400 font-bold text-base flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-400 group-hover:scale-150 transition-transform"></span>
                  {section.heading}
                </h4>
                <div className="pl-4 border-l-2 border-white/5 text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">
                  {section.content}
                </div>
              </div>
            ))}
          </div>

          {/* Conclusion */}
          <section className="p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10 rounded-3xl">
            <h3 className="text-lg font-bold text-white mb-2">Conclusion</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {notes.conclusion}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
