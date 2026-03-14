import { useState } from 'react';
import { ThemeType, THEMES } from './types';
import GameBoard from './components/GameBoard';
import { motion } from 'motion/react';
import { Brain, Sparkles, ChevronRight } from 'lucide-react';

export default function App() {
  const [selectedTheme, setSelectedTheme] = useState<ThemeType | null>(null);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center min-h-screen">
        {/* Header */}
        <header className="text-center space-y-4 mb-12">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest"
          >
            <Sparkles className="w-3 h-3" />
            <span>AI Powered Memory Game</span>
          </motion.div>
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter text-white"
          >
            Memory<span className="text-indigo-500">Quest</span>
          </motion.h1>
          <motion.p 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 max-w-md mx-auto"
          >
            Test your focus with our AI-generated themes. Choose a world and start matching.
          </motion.p>
        </header>

        {!selectedTheme ? (
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {THEMES.map((theme, index) => (
              <button
                key={theme}
                onClick={() => setSelectedTheme(theme)}
                className="group relative overflow-hidden bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl text-left transition-all hover:border-indigo-500/50 hover:bg-zinc-900"
              >
                <div className="relative z-10 flex items-center justify-between">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">{theme}</h3>
                    <p className="text-zinc-500 text-sm">Generate unique {theme.toLowerCase()} icons for your quest.</p>
                  </div>
                  <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                </div>
                {/* Hover effect background */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </motion.div>
        ) : (
          <div className="w-full space-y-8">
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              <button 
                onClick={() => setSelectedTheme(null)}
                className="text-zinc-500 hover:text-white flex items-center space-x-2 transition-colors font-medium"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span>Back to Themes</span>
              </button>
              <div className="flex items-center space-x-2 text-indigo-400 font-bold">
                <Brain className="w-4 h-4" />
                <span>{selectedTheme} Mode</span>
              </div>
            </div>
            <GameBoard theme={selectedTheme} />
          </div>
        )}

        <footer className="mt-auto pt-12 text-zinc-600 text-xs font-medium tracking-widest uppercase">
          Built with AI Studio & Gemini
        </footer>
      </main>
    </div>
  );
}
