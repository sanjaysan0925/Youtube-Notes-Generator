
import React from 'react';
import { Youtube, Sparkles } from 'lucide-react';

interface InputSectionProps {
  url: string;
  onUrlChange: (url: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({ url, onUrlChange, onSubmit, isLoading }) => {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Youtube className={`w-5 h-5 ${url ? 'text-red-500' : 'text-slate-400'} transition-colors`} />
        </div>
        <input
          type="text"
          value={url}
          onChange={(e) => onUrlChange(e.target.value)}
          placeholder="Paste YouTube Video Link Here..."
          className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-500 text-slate-100"
          disabled={isLoading}
        />
        <div className="absolute inset-0 rounded-2xl bg-blue-500/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"></div>
      </div>
      
      <button
        onClick={onSubmit}
        disabled={isLoading || !url}
        className="w-full py-4 futuristic-gradient hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl font-bold text-white shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-[0.98]"
      >
        {isLoading ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Smart Notes
          </>
        )}
      </button>
    </div>
  );
};
