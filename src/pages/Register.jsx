import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';

export default function Register() {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'client' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Password Validation Regex
  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < minLength) return "Password must be at least 8 characters.";
    if (!hasUpperCase) return "Add at least one uppercase letter.";
    if (!hasLowerCase) return "Add at least one lowercase letter.";
    if (!hasNumber) return "Add at least one number.";
    if (!hasSpecialChar) return "Add at least one special character.";
    return null;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    // 1. Validate Email Format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Invalid email format.");
      return;
    }

    // 2. Validate Password Strength
    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    try {
      await api.post('/api/users/register', formData);
      alert("Identity Created Successfully");
      navigate('/login');
    } catch (error) {
      setError("Registration Failed: Email might already be registered.");
    }
  };

  return (
    <div className="min-h-screen bg-[#060606] flex items-center justify-center p-6 selection:bg-[#C5A368]/30">
      <div className="w-full max-w-md space-y-12 p-12 border border-white/5 bg-white/[0.01] rounded-[3rem] backdrop-blur-3xl">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">Registry</h2>
          <p className="text-zinc-500 text-[10px] uppercase tracking-[0.4em] font-bold">New Identity Initialization</p>
        </div>

        {/* ERROR MESSAGE DISPLAY */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl">
            <p className="text-red-400 text-[10px] uppercase font-black tracking-widest text-center">{error}</p>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-600 ml-4">Email Address</label>
            <input 
              type="email" required
              className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-[#C5A368] transition-all"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-600 ml-4">Identity Role</label>
            <select 
              className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-zinc-400 outline-none focus:border-[#C5A368] appearance-none"
              onChange={(e) => setFormData({...formData, role: e.target.value})}
            >
              <option value="client">Client</option>
              <option value="architect">Architect</option>
              <option value="contractor">Contractor</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-600 ml-4">Secure Key</label>
            <input 
              type="password" required
              className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:border-[#C5A368] transition-all"
              placeholder="Min 8 chars, A-Z, 0-9, @"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button type="submit" className="w-full py-4 bg-white text-black font-black uppercase tracking-widest rounded-full hover:bg-[#C5A368] transition-all transform active:scale-95">
            Create Identity
          </button>
        </form>

        <p className="text-center text-zinc-600 text-[10px] uppercase tracking-widest">
          Existing Identity? 
          <Link to="/login" className="text-white font-black ml-2 hover:text-[#C5A368]">Login Here</Link>
        </p>
      </div>
    </div>
  );
}