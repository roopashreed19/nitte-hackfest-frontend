import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, Pause, FastForward, Settings, ZoomIn, ZoomOut, PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DetailedPlan() {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);

  // Mock Data for the Timeline (1 unit = 1 Week)
  const currentWeek = 7.5; // This represents "Today" (The Playhead)

  const tracks = [
    { id: 1, title: "Phase 01: Earthwork & Site Prep", start: 0, duration: 3, type: "completed" },
    { id: 2, title: "Phase 02: Substructure Operations", start: 3, duration: 3, type: "completed" },
    { id: 3, title: "Phase 03: Superstructure Erection", start: 6, duration: 5, type: "in-progress" },
    { id: 4, title: "Milestone: As-Built Neural Scan", start: 11, duration: 1, type: "scan" },
    { id: 5, title: "Phase 04: MEP Systems Rough-In", start: 11, duration: 4, type: "pending" },
    { id: 6, title: "Phase 05: Architectural Finishes", start: 14, duration: 2, type: "pending" },
  ];

  const getTrackColor = (type) => {
    switch(type) {
      case 'completed': return 'bg-zinc-600 border-zinc-500 text-zinc-300';
      case 'in-progress': return 'bg-[#C5A368]/80 border-[#C5A368] text-black shadow-[0_0_15px_rgba(197,163,104,0.4)]';
      case 'scan': return 'bg-green-500/80 border-green-400 text-black shadow-[0_0_15px_rgba(34,197,94,0.4)]';
      case 'pending': return 'bg-zinc-800 border-white/10 text-zinc-500';
      default: return 'bg-zinc-800';
    }
  };

  return (
    // 'fixed inset-0' prevents the whole page from scrolling
    <div className="fixed inset-0 bg-[#050505] text-white font-sans flex flex-col overflow-hidden z-50">
      
      {/* --- HEADER --- */}
      <div className="h-20 px-8 border-b border-white/10 bg-black/80 flex justify-between items-center z-20 flex-shrink-0">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate(-1)}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-white"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-xl font-black italic tracking-tighter uppercase text-[#C5A368]">
              SAHYADRI BLOCK 2
            </h1>
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">
              Master Project Timeline • Phase 1
            </p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/viewer/sahyadri-block-2')} 
          className="flex items-center gap-2 px-6 py-2.5 bg-[#C5A368] text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-white transition-all shadow-[0_0_20px_rgba(197,163,104,0.2)]"
        >
          <PlayCircle size={16} /> Enter 3D Viewer
        </button>
      </div>

      {/* --- TOP HALF: BLANK PLACEHOLDER FOR 3D MODEL --- */}
      <div className="h-[45vh] w-full border-b border-white/10 bg-black flex-shrink-0 relative flex flex-col items-center justify-center">
         {/* Subtle background grid to make it look less empty */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
         
         <p className="text-zinc-700 font-black tracking-[0.4em] uppercase text-xs z-10 animate-pulse">
            [ 3D Model Render Area ]
         </p>
      </div>

      {/* --- BOTTOM HALF: TIMELINE EDITOR UI --- */}
      <div className="flex-grow flex flex-col p-4 md:p-6 gap-4 overflow-hidden bg-zinc-950">
        
        {/* Editor Toolbar */}
        <div className="flex justify-between items-center bg-zinc-900/50 border border-white/10 rounded-2xl p-3 flex-shrink-0">
            <div className="flex items-center gap-4">
                <button onClick={() => setIsPlaying(!isPlaying)} className="p-2 hover:text-[#C5A368] transition-colors rounded-lg">
                    {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                </button>
                <button className="p-2 text-zinc-500 hover:text-white transition-colors"><FastForward size={18} fill="currentColor" /></button>
                <div className="h-5 w-px bg-white/10 mx-2" />
                {/* Timecode */}
                <span className="font-mono text-lg font-bold tracking-widest text-[#C5A368]">
                    00:07:14:<span className="text-xs text-zinc-500">02</span>
                </span>
            </div>

            <div className="flex items-center gap-4 text-zinc-500">
                <button className="p-1.5 hover:text-white transition-colors"><ZoomOut size={16} /></button>
                <div className="w-20 h-1 bg-zinc-800 rounded-full overflow-hidden hidden md:block">
                    <div className="w-1/2 h-full bg-[#C5A368] rounded-full" />
                </div>
                <button className="p-1.5 hover:text-white transition-colors"><ZoomIn size={16} /></button>
                <div className="h-5 w-px bg-white/10 mx-2 hidden md:block" />
                <button className="p-1.5 hover:text-white transition-colors hidden md:block"><Settings size={16} /></button>
            </div>
        </div>

        {/* --- TIMELINE AREA --- */}
        <div className="flex-grow bg-black/40 border border-white/10 rounded-2xl flex overflow-hidden relative">
            
            {/* Left Column: Tracks (Names) */}
            <div className="w-56 md:w-64 flex-shrink-0 border-r border-white/10 bg-black/60 z-20 flex flex-col">
                <div className="h-8 border-b border-white/10 flex items-center px-4 bg-zinc-900/50 flex-shrink-0">
                    <span className="text-[8px] font-black uppercase tracking-widest text-zinc-500">Project Phase / Milestone</span>
                </div>
                
                {/* Track Names */}
                <div className="flex-grow overflow-y-auto no-scrollbar">
                    {tracks.map((track) => (
                        <div key={track.id} className="h-12 flex items-center px-4 border-b border-white/5 group hover:bg-white/5 transition-colors">
                            <div className="flex flex-col">
                                <span className="text-[10px] md:text-xs font-bold text-zinc-300 truncate">{track.title}</span>
                                <span className="text-[8px] uppercase tracking-widest text-zinc-600">Track 0{track.id}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Column: The Grid & Clips */}
            <div className="flex-grow relative overflow-auto no-scrollbar bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:5%_100%]">
                
                {/* Time Ruler (Weeks) */}
                <div className="h-8 border-b border-white/10 bg-zinc-900/80 sticky top-0 z-10 flex backdrop-blur-md">
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className="w-[5%] flex-shrink-0 border-l border-white/10 h-full flex items-end pb-1 pl-1">
                            <span className="text-[8px] font-bold text-zinc-500">Wk {i+1}</span>
                        </div>
                    ))}
                </div>

                {/* THE PLAYHEAD (Current Time Indicator) */}
                <motion.div 
                    initial={{ left: 0 }}
                    animate={{ left: `${currentWeek * 5}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="absolute top-0 bottom-0 w-px bg-red-500 z-30 pointer-events-none"
                >
                    <div className="absolute top-0 -translate-x-1/2 w-2.5 h-3 bg-red-500 rounded-b-sm flex items-center justify-center">
                        <div className="w-0.5 h-0.5 bg-white rounded-full" />
                    </div>
                    {/* Glowing Trail */}
                    <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-red-500/20 to-transparent -z-10" />
                </motion.div>

                {/* The Track Rows & Clips */}
                <div className="relative">
                    {tracks.map((track) => (
                        <div key={track.id} className="h-12 border-b border-white/5 relative">
                            {/* The Clip */}
                            <motion.div 
                                initial={{ opacity: 0, scaleX: 0 }}
                                animate={{ opacity: 1, scaleX: 1 }}
                                transition={{ duration: 0.5, delay: track.id * 0.1 }}
                                style={{ 
                                    left: `${track.start * 5}%`, 
                                    width: `${track.duration * 5}%`,
                                    originX: 0
                                }}
                                className={`absolute top-1.5 bottom-1.5 rounded-md border flex items-center px-2 md:px-3 overflow-hidden cursor-pointer hover:brightness-110 transition-all ${getTrackColor(track.type)}`}
                            >
                                {/* Diagonal stripes for in-progress tasks */}
                                {track.type === 'in-progress' && (
                                    <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,0,0,0.1)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.1)_50%,rgba(0,0,0,0.1)_75%,transparent_75%,transparent)] bg-[length:16px_16px] animate-[slide_1s_linear_infinite]" />
                                )}

                                <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-wider relative z-10 whitespace-nowrap overflow-hidden text-ellipsis">
                                    {track.title}
                                </span>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
      </div>

    </div>
  );
}