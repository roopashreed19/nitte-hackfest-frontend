import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const params = new URLSearchParams();
      params.append('username', email);
      params.append('password', password);

      const response = await api.post('/api/auth/login', params);
      localStorage.setItem('access_token', response.data.access_token);
      navigate('/dashboard');
    } catch (error) {
      alert("Unauthorized Access: Check Identity Credentials");
    }
  };

  return (
    <div className="min-h-screen bg-[#060606] flex items-center justify-center p-6 selection:bg-[#C5A368]/30">
      <div className="w-full max-w-md space-y-12 p-12 border border-white/5 bg-white/[0.01] rounded-[3rem] backdrop-blur-3xl">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">Identity Check</h2>
          <p className="text-zinc-500 text-[10px] uppercase tracking-[0.4em] font-bold">Neural Interface Authorization</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-600 ml-4">Registry Email</label>
            <input 
              type="email" required
              className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-[#C5A368] transition-all"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-600 ml-4">Secure Key</label>
            <input 
              type="password" required
              className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-[#C5A368] transition-all"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full py-4 bg-white text-black font-black uppercase tracking-widest rounded-full hover:bg-[#C5A368] transition-all transform active:scale-95 shadow-xl">
            Authorize Access
          </button>
        </form>

        <p className="text-center text-zinc-600 text-[10px] uppercase tracking-widest">
          New to the interface? 
          <Link to="/register" className="text-white font-black ml-2 hover:text-[#C5A368]">Initialize Account</Link>
        </p>
      </div>
    </div>
  );
}