import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Send, CheckCircle2, Clock, Calendar } from 'lucide-react';

export default function ContractorPortal() {
  const navigate = useNavigate();

  const clients = [
    { 
      id: "sahyadri-block-2", 
      name: "Sahyadri Block 2", 
      client: "Dr. Manjunath", 
      status: "In Progress",
      timeline: [
        { week: "THIS WEEK", task: "Foundation Verification & Neural Mapping", status: "current" },
        { week: "NEXT WEEK", task: "Structural Framework & Pillar Alignment", status: "upcoming" }
      ]
    },
    { 
      id: "student-hostel", 
      name: "Student Hostel", 
      client: "Mr. Shrinivas", 
      status: "Structural Phase",
      timeline: [
        { week: "THIS WEEK", task: "L2 Slab Casting & Quality Scan", status: "current" },
        { week: "NEXT WEEK", task: "Electrical Conduit Routing", status: "upcoming" }
      ]
    },
    { 
      id: "auditorium", 
      name: "Auditorium", 
      client: "Palguni", 
      status: "Initial Scan",
      timeline: [
        { week: "THIS WEEK", task: "Drone Swarm Spatial Data Collection", status: "current" },
        { week: "NEXT WEEK", task: "Point Cloud Generation & Calibration", status: "upcoming" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] p-8 md:p-12 text-white font-sans">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-black italic text-[#C5A368] tracking-tighter uppercase">CONTRACTOR DASHBOARD</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px] mt-1">Operational Site Management</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase text-zinc-400">
          <Calendar size={14} className="text-[#C5A368]" /> April 2026 Schedule
        </div>
      </div>
      
      {/* PROJECT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {clients.map(project => (
          <motion.div 
            key={project.id} 
            whileHover={{ y: -8, borderColor: 'rgba(197,163,104,0.3)' }} 
            className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-xl flex flex-col h-full group"
          >
            {/* Top Badge & Title */}
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-black bg-[#C5A368]/10 px-3 py-1.5 rounded-full text-[#C5A368] uppercase tracking-widest border border-[#C5A368]/20">
                {project.status}
              </span>
              <CheckCircle2 size={18} className="text-green-500/50 group-hover:text-green-500 transition-colors" />
            </div>
            
            <h2 className="text-2xl font-bold mb-1 tracking-tight">{project.name}</h2>
            <p className="text-zinc-500 text-[10px] font-black mb-8 uppercase tracking-widest">
              Owner: <span className="text-zinc-300">{project.client}</span>
            </p>
            
            {/* MINI TIMELINE UI */}
            <div className="flex-grow mb-8 space-y-5">
              {project.timeline.map((item, index) => (
                <div key={index} className="flex gap-4 relative">
                  {/* Vertical connecting line */}
                  {index !== project.timeline.length - 1 && (
                    <div className="absolute left-2.5 top-6 w-px h-full bg-white/10" />
                  )}
                  
                  {/* Timeline Dot */}
                  <div className="flex flex-col items-center mt-1">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center bg-[#050505] z-10 ${item.status === 'current' ? 'border-[#C5A368]' : 'border-zinc-700'}`}>
                      {item.status === 'current' && <div className="w-2 h-2 bg-[#C5A368] rounded-full animate-pulse" />}
                    </div>
                  </div>
                  
                  {/* Timeline Text */}
                  <div>
                    <p className={`text-[9px] font-black uppercase tracking-widest mb-1 ${item.status === 'current' ? 'text-[#C5A368]' : 'text-zinc-600'}`}>
                      {item.week}
                    </p>
                    <p className={`text-xs font-bold leading-relaxed ${item.status === 'current' ? 'text-white' : 'text-zinc-400'}`}>
                      {item.task}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* ACTION BUTTONS */}
            <div className="space-y-3 mt-auto">
              
              {/* BUTTON 1: Update Client */}
              <button 
                onClick={() => navigate(`/portal/updates/${project.id}`)}
                className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3 text-zinc-300 hover:text-white"
              >
                <MessageSquare size={16} className="text-[#C5A368]"/> Update Client
              </button>

              {/* BUTTON 2: View Detailed Plan (Now points to /plan/:id) */}
              <button 
                onClick={() => navigate(`/plan/${project.id}`)}
                className="w-full py-4 bg-[#C5A368] text-black font-black uppercase tracking-widest rounded-2xl text-xs flex items-center justify-center gap-3 shadow-[0_10px_20px_rgba(197,163,104,0.15)] hover:bg-[#e3c186] transition-all hover:scale-[1.02]"
              >
                <Clock size={16}/> View Detailed Plan
              </button>
            </div>
            
          </motion.div>
        ))}
      </div>
    </div>
  );
}