/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Gamepad2, ArrowLeft, Maximize2, ExternalLink, Filter } from 'lucide-react';
import gamesData from './games.json';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGame, setSelectedGame] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const categories = ['All', ...new Set(gamesData.map(g => g.category))];

  const filteredGames = gamesData.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenGame = (game) => {
    setSelectedGame(game);
  };

  const handleBack = () => {
    setSelectedGame(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={handleBack}
        >
          <div className="bg-indigo-500 p-2 rounded-lg group-hover:scale-110 transition-transform shadow-lg shadow-indigo-500/20">
            <Gamepad2 size={20} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            PORTAL<span className="text-indigo-400">GAMES</span>
          </h1>
        </div>

        {!selectedGame && (
          <div className="hidden md:flex items-center bg-slate-800 border border-slate-700/50 rounded-full px-4 py-1.5 gap-2 w-80 focus-within:ring-2 focus-within:ring-indigo-500/50 transition-all">
            <Search size={16} className="text-slate-500" />
            <input 
              type="text" 
              placeholder="Search games..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-600"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Network Status</span>
            <span className="text-[10px] text-emerald-400 font-mono tracking-tighter flex items-center gap-1">
              <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.6)]" /> OPTIMAL
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden lg:overflow-visible h-[calc(100vh-4rem)]">
        {/* Sidebar - Categories */}
        {!selectedGame && (
          <aside className="hidden lg:flex w-56 bg-slate-900/30 border-r border-slate-800 flex-col p-6 gap-8 shrink-0">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-4 flex items-center gap-2">
                <Filter size={12} /> Navigation
              </h3>
              <div className="flex flex-col gap-1.5 text-sm font-medium">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left px-4 py-2 rounded-xl transition-all ${
                      selectedCategory === cat 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto">
              <h3 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-4">System</h3>
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <div className="flex justify-between text-[11px] mb-2 text-slate-400">
                  <span>Server Load</span>
                  <span className="text-emerald-400 font-mono">1.2%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-700 rounded-full">
                  <div className="h-1.5 w-1/3 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 md:p-10 custom-scrollbar">
          <AnimatePresence mode="wait">
            {selectedGame ? (
              <motion.div 
                key="player"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="h-full flex flex-col gap-6"
              >
                <div className="flex items-center justify-between bg-slate-900/40 p-4 rounded-2xl border border-slate-800/50">
                  <button 
                    onClick={handleBack}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group px-4 py-2 bg-slate-800/50 rounded-xl"
                  >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-bold">Back</span>
                  </button>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-indigo-400 uppercase tracking-[0.2em] font-black mb-1">
                      {selectedGame.category}
                    </span>
                    <h2 className="text-xl font-black tracking-tight uppercase italic">{selectedGame.title}</h2>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2.5 bg-slate-800/80 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors" title="External Link">
                      <ExternalLink size={18} />
                    </button>
                    <button className="p-2.5 bg-slate-800/80 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors" title="Fullscreen">
                      <Maximize2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 bg-slate-950 rounded-[2rem] border border-slate-800 overflow-hidden relative group shadow-2xl">
                  <iframe 
                    src={selectedGame.url} 
                    className="w-full h-full"
                    title={selectedGame.title}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.8)]" />
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="gallery"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-12"
              >
                {/* Hero / Featured (Only if no category selected) */}
                {selectedCategory === 'All' && searchTerm === '' && (
                  <div className="relative rounded-[2.5rem] overflow-hidden aspect-[21/9] flex items-end p-8 md:p-16 border border-slate-800 group shadow-2xl">
                    <img 
                      src="https://picsum.photos/seed/portal/1200/600?blur=1" 
                      alt="Featured" 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    <div className="relative z-10 space-y-6 max-w-2xl">
                      <div className="inline-flex items-center gap-2 bg-indigo-600 px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                        <span className="text-white text-[10px] font-black uppercase tracking-widest">Featured Game</span>
                      </div>
                      <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">
                        SLOPE <span className="text-indigo-500">REDUX</span>
                      </h2>
                      <p className="text-slate-300 text-sm md:text-lg leading-relaxed font-medium">
                        Enter the void and experience the highest fidelity unblocked gravity racing available on the network.
                      </p>
                      <button 
                        onClick={() => handleOpenGame(gamesData[0])}
                        className="bg-white text-slate-950 px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-400 hover:scale-105 transition-all flex items-center gap-3 shadow-xl shadow-white/5"
                      >
                        Launch Game <Gamepad2 size={20} className="group-hover:rotate-12 transition-transform" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Grid */}
                <div className="space-y-8">
                  <div className="flex items-center justify-between px-2">
                    <h3 className="text-xs uppercase tracking-[0.3em] font-black text-slate-500 flex items-center gap-3">
                       <span className="w-8 h-[2px] bg-indigo-500/30"></span>
                       {selectedCategory === 'All' ? 'System Directory' : `${selectedCategory} Module`}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">{filteredGames.length} AVAILABLE_SLOTS</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-8">
                    {filteredGames.map((game, i) => (
                      <motion.div 
                        key={game.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="group flex flex-col gap-4 cursor-pointer"
                        onClick={() => handleOpenGame(game)}
                      >
                        <div className="aspect-video bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 transition-all duration-500 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] relative">
                          <img 
                            src={game.thumbnail} 
                            alt={game.title} 
                            className="w-full h-full object-cover grayscale-[0.2] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                             <div className="w-14 h-14 bg-white text-slate-950 rounded-full flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-500">
                               <Gamepad2 size={28} />
                             </div>
                          </div>
                          <div className="absolute top-4 left-4 px-2 py-1 bg-slate-950/60 backdrop-blur-md rounded-lg text-[9px] uppercase tracking-widest font-black border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                            {game.category}
                          </div>
                        </div>
                        <div className="px-2">
                          <h4 className="font-black text-base tracking-tight group-hover:text-indigo-400 transition-colors uppercase italic">{game.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Category::{game.category}</span>
                            <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                            <span className="text-[10px] text-emerald-500/60 font-mono tracking-tighter">STABLE</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {filteredGames.length === 0 && (
                    <div className="py-24 flex flex-col items-center justify-center text-slate-700 gap-6">
                      <div className="relative">
                        <Search size={64} strokeWidth={1} className="animate-pulse" />
                        <div className="absolute inset-0 blur-xl bg-indigo-500/20" />
                      </div>
                      <p className="text-sm font-bold tracking-widest uppercase italic">Error::No_Matches_Found</p>
                      <button 
                        onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
                        className="px-6 py-2 bg-slate-800 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full hover:bg-slate-700 hover:text-white transition-all"
                      >
                        Reset System Cache
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="h-10 px-8 bg-slate-900 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500 font-mono tracking-tighter">
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span> STATUS: SECURE_UPTIME</span>
          <span>//</span>
          <span>LOCATION: US-EAST-01_NODE</span>
        </div>
        <div className="flex gap-6 items-center">
          <span className="text-slate-600">CLIENT_ID: 121B-45X-77Z</span>
          <div className="flex gap-4">
            <span>PLAYERS: 18,942</span>
            <span className="text-indigo-400">LATENCY: 12ms</span>
          </div>
        </div>
      </footer>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
