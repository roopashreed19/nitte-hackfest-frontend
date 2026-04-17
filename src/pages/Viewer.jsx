import React, { useState } from 'react';
import { Eye, Layers, ArrowLeft, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Viewer() {
  const navigate = useNavigate();
  // State to track which mode is active ('pv' or 'depth')
  const [viewMode, setViewMode] = useState('pv'); 

  return (
    <div className="relative w-full h-screen bg-[#050505] overflow-hidden text-white font-sans flex flex-col">
      
      {/* --- BACKGROUND GRID (Placeholder until 3D loads) --- */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] pointer-events-none" />

      {/* --- FLOATING UI OVERLAY --- */}
      <div className="absolute inset-0 z-50 p-8 flex flex-col justify-between pointer-events-none">
        
        {/* TOP BAR */}
        <div className="flex justify-between items-start pointer-events-auto">
          
          {/* Back Button & Status */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigate(-1)}
              className="p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 hover:border-[#C5A368]/50 transition-all text-white group"
            >
              <ArrowLeft size={20} className="group-hover:text-[#C5A368] transition-colors" />
            </button>
            <div className="hidden md:block">
              <h1 className="text-xl font-black italic tracking-tighter uppercase text-[#C5A368]">
                Sahyadri Viewer
              </h1>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> 
                System Online
              </p>
            </div>
          </div>

          {/* THE TOGGLE SWITCHES */}
          <div className="flex bg-black/60 backdrop-blur-2xl border border-white/10 rounded-2xl p-1.5 shadow-2xl">
            <button 
              onClick={() => setViewMode('pv')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                viewMode === 'pv' 
                  ? 'bg-[#C5A368] text-black shadow-[0_0_20px_rgba(197,163,104,0.3)]' 
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              <Eye size={16} /> POV Mode
            </button>
            <button 
              onClick={() => setViewMode('depth')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                viewMode === 'depth' 
                  ? 'bg-[#C5A368] text-black shadow-[0_0_20px_rgba(197,163,104,0.3)]' 
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              <Layers size={16} /> Depth Map
            </button>
          </div>

        </div>

        {/* BOTTOM TELEMETRY (Optional, adds to the vibe) */}
        <div className="flex justify-between items-end pointer-events-auto">
           <div className="px-6 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full flex items-center gap-4">
              <Activity size={14} className="text-[#C5A368]" />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-400">
                Mode Active: <span className="text-white">{viewMode.toUpperCase()}</span>
              </span>
          </div>
        </div>

      </div>

      {/* --- 3D CANVAS GOES HERE LATER --- */}
      <div className="flex-grow flex items-center justify-center z-10">
         <p className="text-zinc-600 font-bold tracking-[0.3em] uppercase text-xs animate-pulse">
            [ Waiting for Splat Data... ]
         </p>
      </div>

    </div>
  );
}