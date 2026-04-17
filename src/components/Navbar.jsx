import { Zap, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] border-b border-white/5 bg-black/40 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        
        {/* LOGO SECTION - Now clickable to return home */}
        <Link to="/" className="flex items-center gap-4 group">
          <div className="w-12 h-12 bg-[#C5A368] rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(197,163,104,0.2)] group-hover:shadow-[0_0_40px_rgba(197,163,104,0.4)] transition-all duration-500">
            <Zap size={24} className="text-black fill-black" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter uppercase italic text-white leading-none">
              Sonar<span className="text-[#C5A368]">3D</span>
            </span>
            <span className="text-[8px] font-bold text-zinc-500 tracking-[0.3em] uppercase mt-1">
              Neural Interface
            </span>
          </div>
        </Link>
        
        {/* RIGHT SECTION - Status & Profile Placeholder */}
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-3">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500/80">
              System Online
            </span>
          </div>
          
          <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/20 transition-all cursor-pointer">
            <User size={18} />
          </div>
        </div>

      </div>
    </nav>
  );
}