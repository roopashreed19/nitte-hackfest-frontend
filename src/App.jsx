import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Background3D from './components/Background3D';
import LiquidGlass from './components/LiquidGlass';
import DetailedPlan from './pages/DetailedPlan';
// Import your existing pages
import Viewer from './pages/Viewer';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';

// Import the new Neural Portals
import ArchitectPortal from './pages/ArchitectPortal';
import ContractorPortal from './pages/ContractorPortal';
import ClientPortal from './pages/ClientPortal';

function App() {
  const location = useLocation();
  
  // Check if we are currently looking at a 3D model
  const isViewer = location.pathname.startsWith('/viewer');

  return (
    <main className="relative w-full min-h-screen bg-[#050505]">
      {/* CONDITIONAL RENDERING: Prevent GPU Overload */}
      {!isViewer && (
        <div className="fixed inset-0 z-0">
          <Background3D />
          <LiquidGlass />
        </div>
      )}
      
      {!isViewer && <Navbar />}

      <Routes>
        {/* Landing Page */}
        <Route path="/" element={
          <>
            <Hero />
            <footer className="relative z-10 py-12 text-center">
              <div className="max-w-7xl mx-auto px-6">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600">
                  Sonar3D™ <span className="mx-4 text-zinc-800">|</span> Neural Spatial Intelligence © 2026
                </p>
              </div>
            </footer>
          </>
        } />

        {/* Auth & General Dashboard */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Role-Specific Portals */}
        <Route path="/portal/architect" element={<ArchitectPortal />} />
        <Route path="/portal/contractor" element={<ContractorPortal />} />
        <Route path="/portal/client" element={<ClientPortal />} />
        
        {/* The 3D Viewer */}
        <Route path="/viewer/:id" element={<Viewer />} />
        <Route path="/plan/:id" element={<DetailedPlan />} />
      </Routes>
    </main>
  );
}

export default App;