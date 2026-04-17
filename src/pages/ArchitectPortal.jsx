import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  UploadCloud, 
  Database, 
  Users, 
  Compass, 
  ChevronRight, 
  CheckCircle2,
  X
} from 'lucide-react';

export default function ArchitectPortal() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Mock list of existing spaces
  const activeSpaces = [
    { id: 1, name: "Sahyadri Main Block", client: "Dr. Manjunath", status: "Active" },
    { id: 2, name: "Admin Wing B", client: "Sahana D", status: "Processing" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] p-8 lg:p-12 text-white font-sans">
      
      {/* 1. HEADER SECTION */}
      <div className="flex justify-between items-end mb-16">
        <div>
          <h1 className="text-5xl font-black italic text-[#C5A368] tracking-tighter">ARCHITECT HUB</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-[0.4em] text-[10px] mt-2">
            Neural Infrastructure Management • Authority Level 01
          </p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-3 px-8 py-4 bg-[#C5A368] text-black font-black text-xs uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(197,163,104,0.2)]"
        >
          <Plus size={18} /> Initialize New Space
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* 2. SPACE MANAGEMENT LIST */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4 ml-2">Active Neural Spaces</h3>
          {activeSpaces.map((space) => (
            <div key={space.id} className="group flex items-center justify-between p-6 bg-white/5 border border-white/10 rounded-3xl hover:border-[#C5A368]/40 transition-all cursor-pointer">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#C5A368]">
                  <Database size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold uppercase tracking-tight">{space.name}</h4>
                  <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Client: {space.client}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-right hidden md:block">
                  <p className="text-[10px] font-black text-zinc-500 uppercase">Status</p>
                  <p className={`text-xs font-bold ${space.status === 'Active' ? 'text-green-500' : 'text-[#C5A368] animate-pulse'}`}>
                    {space.status}
                  </p>
                </div>
                <ChevronRight className="text-zinc-700 group-hover:text-[#C5A368] transition-colors" />
              </div>
            </div>
          ))}
        </div>

        {/* 3. QUICK ACTIONS SIDEBAR */}
        <div className="space-y-8">
          <div className="p-8 bg-gradient-to-br from-[#C5A368]/10 to-transparent border border-[#C5A368]/20 rounded-[2.5rem]">
            <Compass className="text-[#C5A368] mb-6" size={32} />
            <h4 className="text-lg font-bold mb-2">Coordinate Calibration</h4>
            <p className="text-zinc-500 text-sm mb-6">Align your spatial origins to ensure PV and Depth map synchronization across the campus grid.</p>
            <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
              Launch Calibrator
            </button>
          </div>

          <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem]">
            <Users className="text-zinc-500 mb-6" size={32} />
            <h4 className="text-lg font-bold mb-2">Contractor Assignment</h4>
            <p className="text-zinc-500 text-sm mb-6">Link certified site managers to neural spaces for daily progress transmissions.</p>
            <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
              Manage Access
            </button>
          </div>
        </div>
      </div>

      {/* 4. INITIALIZATION MODAL (The Form) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[3rem] p-10 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-black italic text-[#C5A368]">NEW NEURAL SPACE</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-zinc-500 ml-2">Site Name</label>
                    <input type="text" placeholder="e.g. Sahyadri Floor 2" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:border-[#C5A368] outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-zinc-500 ml-2">Assign Client</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:border-[#C5A368] outline-none transition-all appearance-none">
                      <option>Select Client...</option>
                      <option>Dr. Manjunath</option>
                      <option>Rahul G</option>
                    </select>
                  </div>
                </div>

                {/* UPLOAD ZONE */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-zinc-500 ml-2">Neural Model (.splat / .ply)</label>
                  <div className="group relative border-2 border-dashed border-white/10 rounded-[2rem] p-12 flex flex-col items-center justify-center hover:border-[#C5A368]/40 transition-all cursor-pointer bg-white/[0.02]">
                    <UploadCloud size={40} className="text-zinc-600 group-hover:text-[#C5A368] transition-colors mb-4" />
                    <p className="text-sm font-medium text-zinc-400">Drag site scan data here</p>
                    <p className="text-[10px] text-zinc-600 uppercase mt-2">Max File Size: 500MB</p>
                  </div>
                </div>

                <button className="w-full py-5 bg-[#C5A368] text-black font-black uppercase tracking-widest rounded-2xl text-xs shadow-[0_10px_30px_rgba(197,163,104,0.3)] mt-4">
                  Establish Neural Link
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}