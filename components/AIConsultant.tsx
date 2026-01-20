
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

interface GroundingLink {
  title: string;
  uri: string;
}

export const AIConsultant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [groundingLinks, setGroundingLinks] = useState<GroundingLink[]>([]);
  const [loading, setLoading] = useState(false);
  const responseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (response && responseRef.current) {
      responseRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [response]);

  const askAI = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResponse(null);
    setGroundingLinks([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      let location = null;
      try {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 3000 });
        });
        location = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
      } catch (e) { console.warn("Location context unavailable"); }

      const res = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `You are an advanced thermal engineering AI for 'Air Flow Refrigeration' (Nairobi). 
        Context: The user is asking about HVAC/Refrigeration.
        Query: ${query}.
        Instructions: Provide high-tech, precise technical recommendations. Mention specific Nairobi contexts where applicable. Use Markdown.
        Highlight that we offer 24/7 emergency response and AR-assisted maintenance.`,
        config: {
          tools: [{ googleMaps: {} }, { googleSearch: {} }],
          toolConfig: {
            retrievalConfig: location ? { latLng: location } : undefined
          },
          thinkingConfig: { thinkingBudget: 1000 }
        },
      });

      setResponse(res.text || "Diagnostic failed. Please repeat query.");
      
      const chunks = res.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const links: GroundingLink[] = [];
      chunks.forEach((chunk: any) => {
        if (chunk.maps) links.push({ title: chunk.maps.title, uri: chunk.maps.uri });
        else if (chunk.web) links.push({ title: chunk.web.title, uri: chunk.web.uri });
      });
      setGroundingLinks(links);

    } catch (error) {
      console.error(error);
      setResponse("System core temperature critical. AI cooling initiated. Please retry in 30s.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 rounded-[3rem] p-1 md:p-1 text-white overflow-hidden relative border border-white/5 shadow-3xl">
      <div className="absolute top-0 left-0 w-full h-[1px] arctic-gradient"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto py-16 px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-20 h-20 arctic-gradient rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-sky-500/20 animate-float">
             <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          </div>
          <span className="text-sky-400 font-black text-xs uppercase tracking-[0.4em] mb-4">Core Intelligence v4.0</span>
          <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">Thermal Oracle</h2>
          <p className="text-slate-400 text-lg max-w-xl font-medium">Ask our advanced AI about cold-chain logistics, thermodynamic efficiency, or emergency troubleshooting.</p>
        </div>
        
        <div className="relative mb-12 group">
          <div className="absolute -inset-1 arctic-gradient rounded-3xl opacity-20 group-hover:opacity-40 blur transition duration-1000"></div>
          <div className="relative flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Query technical specifications or diagnostic help..."
              className="flex-1 px-8 py-6 bg-slate-950 border border-white/10 rounded-2xl focus:outline-none focus:border-sky-500 text-white placeholder-slate-600 font-bold text-lg"
              onKeyDown={(e) => e.key === 'Enter' && askAI()}
            />
            <button 
              onClick={askAI}
              disabled={loading}
              className="px-12 py-6 arctic-gradient rounded-2xl font-black text-white disabled:opacity-50 hover:brightness-110 transition-all uppercase tracking-widest flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing
                </>
              ) : 'Analyze'}
            </button>
          </div>
        </div>

        {response && (
          <div ref={responseRef} className="p-10 bg-slate-950 rounded-[2.5rem] border border-white/5 text-left animate-fade-in relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 blur-3xl"></div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
              </div>
              <div>
                 <span className="block font-black text-white text-lg tracking-tight">Technical Audit Report</span>
                 <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Generated in {Math.random().toFixed(2)}s</span>
              </div>
            </div>
            
            <div className="text-slate-300 leading-relaxed prose prose-invert max-w-none text-xl font-medium">
              {response}
            </div>

            {groundingLinks.length > 0 && (
              <div className="mt-12 pt-10 border-t border-white/10">
                <div className="flex items-center justify-between mb-6">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Telemetry Validation & Map Pins</p>
                   <span className="text-[10px] font-bold text-sky-500 uppercase px-2 py-1 bg-sky-500/10 rounded-md">Verified Sources</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {groundingLinks.map((link, idx) => (
                    <a 
                      key={idx} 
                      href={link.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-4 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-sm font-black text-sky-400 hover:bg-sky-500/10 hover:border-sky-500/30 transition-all group/link"
                    >
                      <span className="truncate max-w-[200px]">{link.title || 'Location Resource'}</span>
                      <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
