import { motion } from 'framer-motion';

export default function LiquidGlass() {
  return (
    /* The magic happens in the 'blur-3xl' and a high contrast filter */
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050505] opacity-40 mix-blend-screen pointer-events-none" style={{ filter: 'blur(80px) contrast(150%)' }}>
      
      {/* Liquid Blob 1 - Gold */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.5, 0.8, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#C5A368]/30 rounded-full"
      />

      {/* Liquid Blob 2 - Deep Slate/Blue */}
      <motion.div
        animate={{
          x: [0, -150, 100, 0],
          y: [0, 100, -150, 0],
          scale: [1, 1.2, 1.5, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-slate-800/20 rounded-full"
      />

      {/* Liquid Blob 3 - White Accent */}
      <motion.div
        animate={{
          x: [0, 50, -100, 0],
          y: [0, 150, -50, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-white/5 rounded-full"
      />
    </div>
  );
}