import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import { LayoutGrid, ArrowUpRight, Activity } from 'lucide-react';

const Dashboard = () => {
    const [spaces, setSpaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSpaces = async () => {
            try {
                // Corrected endpoint with /api prefix to match FastAPI include_router
                const response = await api.get('/api/get_spaces');
                setSpaces(response.data);
            } catch (error) {
                console.error("Error fetching spaces:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSpaces();
    }, []);

    return (
        <div className="min-h-screen bg-[#060606] text-white selection:bg-[#C5A368]/30">
            <Navbar />
            
            <main className="max-w-7xl mx-auto px-6 pt-40 pb-20">
                <header className="relative mb-16">
                    <div className="flex items-center gap-3 mb-4">
                        <LayoutGrid size={14} className="text-[#C5A368]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
                            Project Command Center
                        </span>
                    </div>
                    
                    <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none mb-6">
                        Construction <span className="text-transparent stroke-text-white">Sites</span>
                    </h1>
                    
                    <div className="flex items-center gap-6">
                        <p className="text-zinc-500 uppercase tracking-widest text-[10px] font-bold">
                            Active 3D Neural Reconstructions
                        </p>
                        <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                    </div>
                </header>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 space-y-4">
                        <div className="w-12 h-12 border-2 border-[#C5A368]/20 border-t-[#C5A368] rounded-full animate-spin" />
                        <p className="text-zinc-500 text-[10px] uppercase tracking-widest animate-pulse">Synchronizing with Atlas...</p>
                    </div>
                ) : spaces.length === 0 ? (
                    <div className="p-20 border border-dashed border-white/5 rounded-[3rem] text-center bg-white/[0.01]">
                        <p className="text-zinc-600 uppercase text-xs tracking-widest mb-4">No active spatial data found</p>
                        <button className="text-[10px] font-black uppercase tracking-widest py-3 px-8 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
                            Initialize First Scan
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {spaces.map((space) => (
                            <div 
                                key={space._id} 
                                onClick={() => navigate(`/viewer/${space._id}`)}
                                className="group relative p-8 rounded-[2.5rem] border border-white/5 bg-white/[0.02] hover:bg-[#C5A368]/5 hover:border-[#C5A368]/20 transition-all duration-500 cursor-pointer overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ArrowUpRight className="text-[#C5A368]" size={20} />
                                </div>

                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-8">
                                        <Activity size={12} className="text-green-500" />
                                        <span className="text-[8px] font-black text-green-500 uppercase tracking-[0.2em]">Live Stream</span>
                                    </div>

                                    <h3 className="text-2xl font-black uppercase tracking-tighter leading-tight mb-2 group-hover:text-[#C5A368] transition-colors">
                                        {space.name}
                                    </h3>
                                    <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-medium mb-10">
                                        {space.status || "Ready for Inspection"}
                                    </p>
                                    
                                    <div className="flex justify-between items-end">
                                        <div className="space-y-1">
                                            <p className="text-[8px] text-zinc-600 uppercase font-bold tracking-widest">Neural Link</p>
                                            <p className="text-[10px] text-zinc-400 font-mono">SPLAT_DATA_STABLE</p>
                                        </div>
                                        <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/5 text-[9px] font-black uppercase tracking-widest group-hover:bg-[#C5A368] group-hover:text-black transition-all">
                                            Enter 3D
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;