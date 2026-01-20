
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Calculator } from './components/Calculator';
import { AIConsultant } from './components/AIConsultant';
import { SERVICES, FEATURED_PRODUCTS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-sky-500 selection:text-white scroll-smooth bg-slate-950 text-slate-100">
      <Navbar />
      
      <Hero />

      {/* Futuristic Client Portal Banner */}
      <div className="bg-slate-900/50 py-6 border-b border-white/5 overflow-hidden backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
            </span>
            <p className="text-white font-black text-xs uppercase tracking-[0.2em]">New: Track your maintenance history in real-time</p>
          </div>
          <button className="text-sky-400 font-black text-xs uppercase tracking-widest hover:text-white transition-colors">
            Access Client Portal &rarr;
          </button>
        </div>
      </div>

      {/* Services Grid with 3D Interaction */}
      <section className="py-32 max-w-7xl mx-auto px-6" id="services">
        <div className="text-center mb-24">
          <span className="text-sky-400 font-black text-xs uppercase tracking-[0.4em] mb-6 block">Precision Matrix</span>
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8 tracking-tighter">Thermal Services.</h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto font-medium leading-relaxed">Pioneering HVAC and refrigeration systems across the African continent through innovation and reliability.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="frost-card p-12 rounded-[3rem] group cursor-pointer">
              <div className="text-6xl mb-10 group-hover:scale-125 transition-transform duration-500 inline-block filter drop-shadow-xl">{service.icon}</div>
              <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{service.title}</h3>
              <p className="text-slate-400 text-base leading-relaxed mb-10 font-medium">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-400 bg-sky-900/20 border border-sky-500/20 px-5 py-2 rounded-full">{service.category}</span>
                <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Thermal Diagnostics */}
      <section className="py-32 bg-slate-900 relative overflow-hidden" id="diagnostics">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-sky-500 via-transparent to-transparent opacity-30"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-sky-400 font-black text-xs uppercase tracking-[0.4em] mb-4 block">Simulation Core</span>
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">Load Simulation</h2>
              <p className="text-slate-400 text-lg font-medium">Validate your system requirements before installation. Our thermodynamic engine provides +/- 2% accuracy based on local Nairobi environmental data.</p>
            </div>
            <div className="hidden lg:block">
              <div className="p-4 glass rounded-3xl text-white font-bold text-sm">
                 Active Simulation: 1.2k Nodes
              </div>
            </div>
          </div>
          <Calculator />
        </div>
      </section>

      {/* Modern Catalog */}
      <section className="py-32 max-w-7xl mx-auto px-6" id="products">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 text-center md:text-left">
          <div>
            <span className="text-sky-400 font-black text-xs uppercase tracking-[0.4em] mb-4 block">High-Tier Components</span>
            <h2 className="text-6xl font-black text-white mb-6 tracking-tighter">System Hardware.</h2>
            <p className="text-slate-400 text-xl max-w-xl font-medium leading-relaxed">Industrial-grade evaporators, digital scroll compressors, and intelligent control manifolds.</p>
          </div>
          <button className="group px-10 py-5 border-4 border-white text-white font-black rounded-2xl hover:bg-white hover:text-slate-950 transition-all uppercase tracking-widest text-xs flex items-center gap-3">
            Explore Full Inventory
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {FEATURED_PRODUCTS.map((product) => (
            <div key={product.id} className="overflow-hidden rounded-[3.5rem] frost-card group border-white/5 shadow-2xl">
              <div className="h-96 overflow-hidden relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-8 right-8 arctic-gradient text-white px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl">
                  {product.efficiency}% Peak
                </div>
                <div className="absolute bottom-8 left-8 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">
                  <button className="px-6 py-3 bg-white text-slate-950 rounded-xl font-black text-xs uppercase tracking-widest">Quick View</button>
                </div>
              </div>
              <div className="p-12">
                <p className="text-sky-400 text-[10px] font-black mb-3 uppercase tracking-[0.3em]">{product.type}</p>
                <h3 className="text-3xl font-black text-white mb-6 tracking-tight">{product.name}</h3>
                <div className="flex justify-between items-center pt-8 border-t border-white/5">
                  <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Load Cap: <b className="text-white ml-2">{product.capacity}</b></span>
                  <div className="w-12 h-12 rounded-full border-2 border-white/5 flex items-center justify-center text-slate-600 group-hover:border-sky-500 group-hover:text-sky-500 transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M9 5l7 7-7 7" /></svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Interface Section */}
      <section className="py-32 px-6 bg-slate-900/30 overflow-hidden">
        <div className="max-w-7xl mx-auto">
           <AIConsultant />
        </div>
      </section>

      {/* HQ Command Center */}
      <section className="py-32 bg-slate-950" id="contact">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-sky-400 font-black text-xs uppercase tracking-[0.4em] mb-8 block">Regional Operations</span>
            <h2 className="text-6xl font-black text-white mb-10 leading-[1] tracking-tighter">Nairobi <br/>Nerve Center.</h2>
            <div className="space-y-12">
              <div className="flex items-start gap-8 group cursor-pointer">
                <div className="p-5 bg-slate-900 border border-white/5 rounded-[2rem] text-sky-400 group-hover:arctic-gradient group-hover:text-white transition-all shadow-xl">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-black text-white text-xl uppercase tracking-widest mb-2">Location</h4>
                  <p className="text-slate-400 text-lg font-medium">Cross Ln, Nairobi Central, Kenya</p>
                  <a href="https://maps.app.goo.gl/MZMXPuLxJFU1NpNs6" target="_blank" className="inline-flex items-center gap-2 text-sky-400 font-black text-xs uppercase tracking-[0.2em] hover:underline mt-4">
                    Open Navigation Interface 
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-8">
                <div className="p-5 bg-slate-900 border border-white/5 rounded-[2rem] text-sky-400">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <h4 className="font-black text-white text-xl uppercase tracking-widest mb-2">Technical Hotline</h4>
                  <p className="text-slate-400 text-lg font-medium">+254 721 121458</p>
                  <p className="text-[10px] text-emerald-400 font-black uppercase mt-2 tracking-widest">Verified: 5.0 Star Professional response</p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[600px] rounded-[4rem] overflow-hidden border-[20px] border-slate-900 shadow-3xl relative grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8189682705466!2d36.8208!3d-1.2841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1118f6f5087f%3A0xe5a363f8f1f728c3!2sCross%20Ln%2C%20Nairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
              allowFullScreen={true} 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Global Scaling CTA */}
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto arctic-gradient rounded-[5rem] p-20 md:p-32 text-center text-white shadow-[0_60px_120px_-20px_rgba(14,165,233,0.3)] relative overflow-hidden group">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
           <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-[100px] group-hover:scale-150 transition-transform duration-1000"></div>
           <h2 className="text-6xl md:text-8xl font-black mb-12 relative z-10 leading-[0.8] tracking-tighter">Cooling <br/>Redefined.</h2>
           <p className="text-2xl text-sky-100 mb-16 max-w-2xl mx-auto relative z-10 font-medium leading-relaxed">Partner with Nairobi's technology leader in mission-critical refrigeration and HVAC engineering.</p>
           <div className="flex flex-col sm:flex-row gap-8 justify-center relative z-10">
              <button className="px-16 py-8 bg-white text-slate-950 rounded-[2.5rem] font-black text-2xl shadow-2xl hover:scale-105 transition-all uppercase tracking-widest">
                Start Project
              </button>
              <button className="px-16 py-8 bg-slate-950/40 backdrop-blur-md text-white border border-white/20 rounded-[2.5rem] font-black text-2xl hover:bg-white/10 transition-all uppercase tracking-widest">
                Consult AI
              </button>
           </div>
        </div>
      </section>

      {/* Futuristic Footer */}
      <footer className="bg-slate-950 text-slate-500 py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-24">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 arctic-gradient rounded-2xl flex items-center justify-center shadow-xl shadow-sky-900/40">
                <span className="text-white text-sm font-black">AF</span>
              </div>
              <span className="text-3xl font-black text-white tracking-tighter">AIRFLOW</span>
            </div>
            <p className="text-lg leading-relaxed font-medium text-slate-400">Pioneering cooling architecture and airflow physics since 1998. The standard of excellence in East Africa.</p>
          </div>
          {['Ecosystem', 'Foundation', 'Support'].map((col) => (
            <div key={col}>
              <h4 className="text-white font-black mb-12 uppercase tracking-[0.4em] text-xs">{col}</h4>
              <ul className="space-y-6 text-base font-bold">
                <li><a href="#" className="hover:text-sky-400 transition-colors">Industrial Core</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">AR Maintenance</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Telemetry Hub</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Strategic Labs</a></li>
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-40 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-black uppercase tracking-[0.4em]">
          <p>© 2024 AIRFLOW REFRIGERATION KENYA. ALL SYSTEMS OPTIMAL.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy Protcol</a>
            <a href="#" className="hover:text-white transition-colors">Safety Standards</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
