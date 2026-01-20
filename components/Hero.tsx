
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1581092921461-7d157a12ed36?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Chiller System" 
          className="w-full h-full object-cover opacity-30 scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-in-up">
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <span className="text-white/80 font-bold text-sm tracking-tight">5.0 Star Rated Industrial Contractor</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] mb-8 tracking-tighter">
            INTELLIGENT <br/>
            <span className="text-sky-400">THERMAL.</span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 max-w-lg leading-relaxed font-medium">
            Nairobi's premier HVAC & Refrigeration hub. Experience the future of cooling with AR-driven diagnostics and AI-optimized airflow systems.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="group relative px-10 py-5 arctic-gradient text-white rounded-2xl font-extrabold text-lg shadow-2xl shadow-sky-500/20 hover:scale-105 transition-all overflow-hidden">
              <span className="relative z-10">Get Instant Quote</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            <button className="px-10 py-5 bg-white/5 backdrop-blur-xl text-white border border-white/10 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-3">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
              24/7 Emergency Hub
            </button>
          </div>
        </div>
        
        <div className="hidden lg:block relative airflow-sweep group">
          <div className="relative z-10 w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden border-[12px] border-white/5 shadow-2xl">
             <img src="https://images.unsplash.com/photo-1558389186-438424b00a32?auto=format&fit=crop&q=80&w=1200" alt="Industrial Cooling" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
             
             {/* Virtual Overlay Trigger */}
             <div className="absolute top-8 right-8">
                <button className="p-4 glass rounded-2xl text-slate-900 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-white transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  Enter VR View
                </button>
             </div>

             <div className="absolute bottom-8 left-8 right-8">
                <div className="glass p-6 rounded-3xl border-t border-white/40">
                   <div className="flex justify-between items-center mb-6">
                      <div>
                        <span className="text-slate-950 font-black text-xl block">ArcticFlow™ X-1</span>
                        <span className="text-[10px] font-bold text-sky-600 uppercase">Live Telemetry Active</span>
                      </div>
                      <span className="px-3 py-1 bg-sky-500 rounded-full text-[10px] font-black text-white uppercase tracking-wider animate-pulse">Optimal</span>
                   </div>
                   <div className="grid grid-cols-3 gap-3">
                      <div className="bg-slate-900/5 p-3 rounded-2xl border border-white/20">
                         <p className="text-[8px] uppercase font-bold text-slate-500">Flow</p>
                         <p className="text-sm font-black text-sky-600">850 CFM</p>
                      </div>
                      <div className="bg-slate-900/5 p-3 rounded-2xl border border-white/20">
                         <p className="text-[8px] uppercase font-bold text-slate-500">Temp</p>
                         <p className="text-sm font-black text-slate-800">-22°C</p>
                      </div>
                      <div className="bg-slate-900/5 p-3 rounded-2xl border border-white/20">
                         <p className="text-[8px] uppercase font-bold text-slate-500">Load</p>
                         <p className="text-sm font-black text-emerald-600">64%</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
          {/* Decorative Airflow Lines */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-sky-400/20 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};
