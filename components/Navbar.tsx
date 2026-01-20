
import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-5 mx-auto max-w-7xl mt-4 rounded-3xl">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 arctic-gradient rounded-2xl flex items-center justify-center shadow-xl shadow-sky-900/40">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <span className="text-xl font-black tracking-tighter text-white block leading-none">AIRFLOW</span>
            <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">Refrigeration</span>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-10 font-bold text-sm uppercase tracking-widest text-slate-400">
          <a href="#services" className="hover:text-sky-400 transition-colors">Services</a>
          <a href="#diagnostics" className="hover:text-sky-400 transition-colors">Industrial</a>
          <a href="#products" className="hover:text-sky-400 transition-colors">Diagnostics</a>
          <a href="#contact" className="hover:text-sky-400 transition-colors">Nairobi HQ</a>
        </div>

        <button className="px-8 py-3 arctic-gradient text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-sky-900/20 hover:scale-105 transition-all">
          Client Login
        </button>
      </div>
    </nav>
  );
};
