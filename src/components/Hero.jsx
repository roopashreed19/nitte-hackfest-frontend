import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Layers, HardHat, ArrowRight, Video, Scan, BrainCircuit, Target, ChevronsUpDown, Cpu, Database, Cloud } from 'lucide-react';

export default function Hero() {
  const [showOverview, setShowOverview] = useState(false);
  const navigate = useNavigate();

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } } };
  const item = { hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } };

  return (
    <div className="relative min-h-screen flex flex-col items-center pt-32 pb-20">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto px-6 text-center w-full">
        
        <motion.h1 variants={item} className="text-8xl md:text-[130px] font-black mb-8 tracking-tighter leading-none italic text-white opacity-90 drop-shadow-[0_0_20px_rgba(255,255,255,0.05)]">
          SONAR<span className="text-transparent stroke-text">3D</span>
        </motion.h1>

        <motion.p variants={item} className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-light italic">
          High-fidelity neural spatial intelligence. Site monitoring reimagined.
        </motion.p>

        {/* 1. ROLE PORTALS - Static Display only, no highlights */}
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          <RoleCard icon={<Box size={20}/>} title="Architect" />
          <RoleCard icon={<HardHat size={20}/>} title="Contractor" />
          <RoleCard icon={<Layers size={20}/>} title="Client" />
        </motion.div>

        {/* 2. BUTTON GROUP - Navigation starts here */}
        <motion.div variants={item} className="flex flex-wrap justify-center gap-6 mb-12">
          <button 
            onClick={() => navigate('/login')} 
            className="bg-white text-black px-10 py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-[#C5A368] transition-all active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          >
            Enter Workspace
          </button>
          
          <button 
            onClick={() => setShowOverview(!showOverview)}
            className={`px-10 py-4 rounded-full font-black text-[10px] uppercase tracking-widest transition-all flex items-center gap-2 border ${
              showOverview ? 'bg-[#C5A368] text-black border-[#C5A368]' : 'text-white border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
              System Overview <ChevronsUpDown size={12} className={showOverview ? 'rotate-180 transition-transform' : ''} />
          </button>
        </motion.div>

        {/* 3. EXPANDABLE SYSTEM OVERVIEW - Full Content Preserved */}
        <AnimatePresence>
          {showOverview && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden w-full max-w-5xl mx-auto mb-20"
            >
              <div className="p-12 rounded-[3rem] border border-white/10 bg-white/[0.02] backdrop-blur-3xl text-left space-y-16 shadow-2xl">
                
                <section>
                  <h3 className="text-[#C5A368] text-[10px] font-black uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                    <span className="w-12 h-px bg-[#C5A368]/30"></span> 01. Introduction
                  </h3>
                  <p className="text-zinc-300 text-xl font-light leading-relaxed italic">
                    Sonar3D is a pioneering spatial platform designed to bridge the gap between physical construction sites and digital management. By leveraging <span className="text-white font-semibold">Gaussian Splatting</span>, we transform standard site videos into immersive, photorealistic 3D digital twins.
                  </p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                  <section>
                    <h3 className="text-red-400 text-[10px] font-black uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                      <span className="w-12 h-px bg-red-400/30"></span> 02. The Problem
                    </h3>
                    <ul className="space-y-4 text-zinc-500 text-sm leading-relaxed">
                      <li>• Fragmented 2D data (photos/videos) lacks spatial context.</li>
                      <li>• Frequent site visits are costly and logistically difficult.</li>
                      <li>• Misalignment between stakeholders due to static reports.</li>
                    </ul>
                  </section>
                  <section>
                    <h3 className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                      <span className="w-12 h-px bg-emerald-400/30"></span> 03. The Solution
                    </h3>
                    <ul className="space-y-4 text-zinc-300 text-sm leading-relaxed italic">
                      <li>• Photorealistic Environments: Lifelike, explorable 3D spaces.</li>
                      <li>• Remote Progress Tracking: Monitor site updates globally.</li>
                      <li>• Spatial Node Navigation: Connect points across 3D models.</li>
                    </ul>
                  </section>
                </div>

                <section>
                  <h3 className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.4em] mb-8 flex items-center gap-4">
                    <span className="w-12 h-px bg-cyan-400/30"></span> 04. Technology Stack
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StackItem icon={<Cpu size={18}/>} title="Frontend" tech="React JS, Three.js, R3F" />
                    <StackItem icon={<Database size={18}/>} title="Backend" tech="Python, FastAPI" />
                    <StackItem icon={<Cloud size={18}/>} title="Storage" tech="MongoDB Atlas, AWS S3" />
                    <StackItem icon={<BrainCircuit size={18}/>} title="AI/ML" tech="Gaussian Splatting, Colab" />
                  </div>
                </section>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4. SOLUTIONS / FEATURES Section */}
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left w-full mb-32">
          <SolutionTile icon={<Video />} problem="Fragmented 2D Site Data" solution="Automated Video-to-3D Conversion: Algorithm calculates camera positions and pixel-depth differences." />
          <SolutionTile icon={<Scan />} problem="Site Inspection Bottlenecks" solution="Photorealistic Environments: Generates a lifelike, exploreable space from standard video." />
          <SolutionTile icon={<BrainCircuit />} problem="Spatial Clarity Gaps" solution="Spatial Navigation Nodes: Designated navigation points connecting disparate 3D spaces." />
        </motion.div>

      </motion.div>
    </div>
  );
}

function RoleCard({ icon, title }) {
  return (
    <div className="p-10 rounded-3xl border border-white/5 bg-white/[0.01] transition-all duration-500 text-left backdrop-blur-md flex flex-col items-center justify-center gap-3">
      <div className="text-zinc-600">{icon}</div>
      <h3 className="text-lg font-bold text-white/90 uppercase tracking-tighter">{title} Portal</h3>
      <ArrowRight size={14} className="text-zinc-800" />
    </div>
  );
}

function SolutionTile({ icon, problem, solution }) {
  return (
    <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.01] backdrop-blur-xl hover:border-white/10 transition-colors">
      <div className="mb-6 p-2 w-fit rounded-lg bg-white/5 text-[#C5A368]">{icon}</div>
      <h4 className="text-[10px] uppercase font-black text-zinc-500 tracking-widest mb-1.5">Bottleneck</h4>
      <p className="text-lg font-bold text-white mb-5 tracking-tight leading-tight">{problem}</p>
      <h4 className="text-[10px] uppercase font-black text-zinc-500 tracking-widest mb-1.5">Neural Solution</h4>
      <p className="text-xs leading-relaxed text-zinc-400 font-light italic">"{solution}"</p>
    </div>
  );
}

function StackItem({ icon, title, tech }) {
  return (
    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-[#C5A368]/20 transition-colors group">
      <div className="text-zinc-500 mb-3 group-hover:text-[#C5A368] transition-colors">{icon}</div>
      <h4 className="text-[10px] uppercase font-black tracking-widest text-zinc-500 mb-1">{title}</h4>
      <p className="text-white text-xs font-medium">{tech}</p>
    </div>
  );
}