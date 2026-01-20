
import React, { useState, useMemo } from 'react';
import { CalculatorState } from '../types';

export const Calculator: React.FC = () => {
  const [values, setValues] = useState<CalculatorState>({
    roomWidth: 10,
    roomHeight: 3,
    roomDepth: 10,
    ambientTemp: 30,
    targetTemp: 4
  });

  const results = useMemo(() => {
    const volume = values.roomWidth * values.roomHeight * values.roomDepth;
    const tempDiff = values.ambientTemp - values.targetTemp;
    const btuNeeded = volume * tempDiff * 0.5; 
    const energyCostEstimate = (btuNeeded / 12000) * 0.15;

    return { volume, btuNeeded, energyCostEstimate };
  }, [values]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  return (
    <div className="bg-slate-900 rounded-[2.5rem] shadow-3xl p-10 border border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 opacity-50 rounded-bl-[5rem]"></div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
           <div className="p-3 arctic-gradient rounded-2xl text-white shadow-lg shadow-sky-900/40">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
           </div>
           <h3 className="text-3xl font-black text-white">Thermodynamic Estimator</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Room Dimensions (Meters)</label>
              <div className="grid grid-cols-3 gap-4">
                {['Width', 'Height', 'Depth'].map((dim) => (
                  <div key={dim}>
                    <p className="text-[10px] font-bold text-slate-400 mb-1">{dim}</p>
                    <input 
                      type="number" 
                      name={`room${dim}`} 
                      value={(values as any)[`room${dim}`]} 
                      onChange={handleChange} 
                      className="w-full p-4 bg-slate-950 border-2 border-white/5 rounded-2xl focus:border-sky-500 focus:outline-none transition-all font-bold text-white" 
                    />
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                   <label className="text-xs font-black uppercase tracking-widest text-slate-500">Ambient Temp</label>
                   <span className="text-sm font-black text-white">{values.ambientTemp}°C</span>
                </div>
                <input type="range" min="15" max="50" name="ambientTemp" value={values.ambientTemp} onChange={handleChange} className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500" />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                   <label className="text-xs font-black uppercase tracking-widest text-slate-500">Target Temp</label>
                   <span className="text-sm font-black text-sky-400">{values.targetTemp}°C</span>
                </div>
                <input type="range" min="-30" max="10" name="targetTemp" value={values.targetTemp} onChange={handleChange} className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500" />
              </div>
            </div>
          </div>

          <div className="bg-slate-950 rounded-[2rem] p-8 text-white flex flex-col justify-center relative shadow-inner border border-white/5">
            <div className="absolute top-4 right-6 opacity-10 text-4xl">❄️</div>
            
            <div className="mb-8">
              <span className="text-[10px] uppercase tracking-[0.2em] text-sky-400 font-black">Estimated Required Load</span>
              <div className="text-5xl font-black text-white tabular-nums mt-1">{Math.round(results.btuNeeded).toLocaleString()} <span className="text-lg text-slate-600 font-medium">BTU/h</span></div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Total Volume</p>
                <p className="text-2xl font-black text-white">{results.volume} m³</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Daily OpEx Est.</p>
                <p className="text-2xl font-black text-emerald-400">${results.energyCostEstimate.toFixed(2)}</p>
              </div>
            </div>
            
            <button className="mt-8 w-full py-4 arctic-gradient hover:brightness-110 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-lg shadow-sky-900/20">
              Request Detailed Audit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
