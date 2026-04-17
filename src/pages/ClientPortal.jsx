import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, ArrowRight, Activity, Box } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ClientPortal() {
  const navigate = useNavigate();
  const projectId = "sahyadri-block-2"; // Use your actual ID here

  return (
    <div className="min-h-screen bg-[#050505] p-8 lg:p-12 text-white font-sans">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black italic text-[#C5A368] tracking-tighter">PROJECT HUB</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-[0.4em] text-[10px] mt-2">
            Sahyadri Main Block • Phase 02 • Neural Stream Online
          </p>
        </div>
        <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-2 pr-6 rounded-full">
            <div className="flex -space-x-3 ml-2">
                {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050505] bg-zinc-800" />
                ))}
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Project Team Active</span>
        </div>
      </div>

      {/* --- SINGLE UNIFIED PORTAL LAUNCHER --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full h-[450px] bg-zinc-900/20 border border-white/10 rounded-[3rem] overflow-hidden mb-12 group"
      >
        {/* Background Glow Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,163,104,0.15)_0%,transparent_60%)] opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
        
        {/* Subtle Tech Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10">
          
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-24 h-24 bg-black/40 backdrop-blur-xl border border-[#C5A368]/30 rounded-3xl flex items-center justify-center text-[#C5A368] mb-8 shadow-[0_0_50px_rgba(197,163,104,0.2)]"
          >
            <Box size={48} strokeWidth={1.5} />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white">
            Interactive Visualizer
          </h2>
          
          <p className="text-zinc-400 text-sm md:text-base font-medium max-w-xl mb-10 leading-relaxed">
            Access the live scan of Sahyadri Block 2.Get a detailed view by <span className="text-white">POV Walkthroughs</span> and structural <span className="text-white">Depth Maps</span> directly within the viewer interface.
          </p>

          <button 
            onClick={() => navigate(`/viewer/${projectId}`)}
            className="group/btn px-10 py-5 bg-[#C5A368] text-black font-black uppercase tracking-[0.2em] rounded-2xl flex items-center gap-4 hover:bg-white transition-all shadow-[0_0_40px_rgba(197,163,104,0.4)]"
          >
            Initialize Viewer 
            <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Decorative Corners */}
        <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-white/20 rounded-tl-xl" />
        <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-white/20 rounded-br-xl" />
      </motion.div>

      {/* --- BOTTOM STATUS ROW --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Telemetry Widget */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex items-center gap-6">
            <div className="p-4 bg-green-500/10 rounded-full text-green-500 relative">
                <div className="absolute inset-0 border border-green-500/30 rounded-full animate-ping" />
                <Activity size={24} />
            </div>
            <div>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Neural Link</p>
                <h4 className="font-bold text-white tracking-wide">Telemetry Active</h4>
            </div>
        </div>
        
        {/* Recent Update Widget */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-2 bg-[#C5A368] rounded-full" />
                  <p className="text-[10px] font-black text-[#C5A368] uppercase tracking-widest">Latest Contractor Log</p>
                </div>
                <h4 className="font-bold text-zinc-300">"Foundation verification complete. Spatial data synced."</h4>
            </div>
            <button className="px-8 py-3 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all shrink-0">
                View History
            </button>
        </div>
      </div>

    </div>
  );
}