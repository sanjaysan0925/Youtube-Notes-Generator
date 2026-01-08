
import React, { useState } from 'react';
// Added missing FileText import
import { Sparkles, BrainCircuit, History, AlertCircle, Info, FileText } from 'lucide-react';
import { InputSection } from './components/InputSection';
import { NoteDisplay } from './components/NoteDisplay';
import { generateNotesFromVideo } from './services/geminiService';
import { AppStatus, NoteData, ProcessingState } from './types';
import { extractVideoId } from './utils/helpers';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [noteData, setNoteData] = useState<NoteData | null>(null);
  const [state, setState] = useState<ProcessingState>({
    status: AppStatus.IDLE,
    message: ''
  });

  const handleGenerate = async () => {
    const videoId = extractVideoId(url);
    if (!videoId) {
      setState({ status: AppStatus.ERROR, message: 'Invalid URL', error: 'Please provide a valid YouTube link.' });
      return;
    }

    setState({ status: AppStatus.LOADING, message: 'AI is analyzing the video content...' });
    
    try {
      const notes = await generateNotesFromVideo(url);
      setNoteData(notes);
      setState({ status: AppStatus.SUCCESS, message: 'Notes generated successfully!' });
    } catch (err: any) {
      setState({ 
        status: AppStatus.ERROR, 
        message: 'Generation failed', 
        error: err.message || 'The AI encountered an issue. Check your API key or the video availability.' 
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 p-4 md:p-8 selection:bg-blue-500/30">
      {/* Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-1/2 h-1/2 bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-1/2 h-1/2 bg-purple-600/10 blur-[120px] rounded-full"></div>
      </div>

      <header className="max-w-4xl mx-auto mb-12 text-center no-print">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 mb-6 animate-bounce shadow-xl shadow-blue-500/5">
          <BrainCircuit className="w-5 h-5 text-blue-400" />
          <span className="text-sm font-medium text-slate-300">Next-Gen Learning Assistant</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
          Note<span className="text-blue-500">Genius</span>
          <span className="text-slate-600"> AI</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto">
          Transform any YouTube lesson into high-quality, structured study notes in seconds.
        </p>
      </header>

      <main className="max-w-6xl mx-auto space-y-12 pb-20">
        <section className="no-print">
          <InputSection 
            url={url} 
            onUrlChange={setUrl} 
            onSubmit={handleGenerate} 
            isLoading={state.status === AppStatus.LOADING} 
          />
        </section>

        {state.status === AppStatus.LOADING && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6 no-print">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
              <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-blue-400 animate-pulse" />
            </div>
            <div className="text-center space-y-2">
              <p className="text-xl font-bold text-white">{state.message}</p>
              <p className="text-slate-500 animate-pulse">Scanning transcript, identifying key concepts, and formatting structure...</p>
            </div>
          </div>
        )}

        {state.status === AppStatus.ERROR && (
          <div className="max-w-xl mx-auto p-6 bg-red-500/10 border border-red-500/20 rounded-3xl flex items-start gap-4 no-print animate-in fade-in zoom-in">
            <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-red-400">{state.message}</h3>
              <p className="text-sm text-red-300/80 mt-1">{state.error}</p>
              <button 
                onClick={() => setState({ status: AppStatus.IDLE, message: '' })}
                className="mt-4 text-xs font-bold uppercase tracking-widest text-red-400 hover:underline"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {state.status === AppStatus.SUCCESS && noteData && (
          <NoteDisplay notes={noteData} />
        )}

        {state.status === AppStatus.IDLE && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 no-print opacity-60">
            <div className="p-6 glass-panel rounded-3xl space-y-3">
              <div className="p-3 bg-blue-500/10 w-fit rounded-2xl">
                <History className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-white font-bold">Fast Conversion</h3>
              <p className="text-sm text-slate-400 leading-relaxed">Instantly summarizes hour-long lectures into 5-minute reads.</p>
            </div>
            <div className="p-6 glass-panel rounded-3xl space-y-3">
              <div className="p-3 bg-purple-500/10 w-fit rounded-2xl">
                <Info className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-white font-bold">Structured Learning</h3>
              <p className="text-sm text-slate-400 leading-relaxed">Automatically detects chapters, key terms, and definitions.</p>
            </div>
            <div className="p-6 glass-panel rounded-3xl space-y-3">
              <div className="p-3 bg-pink-500/10 w-fit rounded-2xl">
                <FileText className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-white font-bold">Multi-Format</h3>
              <p className="text-sm text-slate-400 leading-relaxed">Export to TXT or PDF to integrate with your existing workflow.</p>
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 w-full p-6 text-center text-slate-600 text-xs tracking-widest uppercase no-print bg-gradient-to-t from-[#0f172a] to-transparent pointer-events-none">
        Powered by Gemini 3 & AI Studio Technologies
      </footer>
    </div>
  );
};

export default App;
