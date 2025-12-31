import React, { useState, useEffect } from 'react';
import { Layout } from './Layout';
import { CameraScanner } from './CameraScanner';
import { AnalysisResult } from './AnalysisResult';
import { InstallGuide } from './InstallGuide';
import { analyzeEucalyptusImage } from './geminiService';
import { AnalysisState } from './types';

const App: React.FC = () => {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  
  const [analysis, setAnalysis] = useState<AnalysisState>({
    image: null,
    loading: false,
    error: null,
    result: null,
  });

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    if (!isStandalone && isMobile) {
      setTimeout(() => setShowInstallGuide(true), 3000);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleCapture = async (base64Image: string) => {
    if (!navigator.onLine) {
      setAnalysis(prev => ({ 
        ...prev, 
        image: base64Image,
        loading: false, 
        error: "SIGNAL ERROR: AI requires active internet to process diagnostics." 
      }));
      return;
    }

    setIsCameraOpen(false);
    setAnalysis(prev => ({ ...prev, image: base64Image, loading: true, error: null, result: null }));
    
    try {
      const result = await analyzeEucalyptusImage(base64Image);
      setAnalysis(prev => ({ ...prev, loading: false, result }));
    } catch (err: any) {
      setAnalysis(prev => ({ 
        ...prev, 
        loading: false, 
        error: "SCAN FAILED: Image unclear or server timeout. Reposition and try again." 
      }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => handleCapture(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const resetAnalysis = () => {
    setAnalysis({ image: null, loading: false, error: null, result: null });
  };

  return (
    <Layout>
      {!isOnline && (
        <div className="mb-6 bg-red-600 text-white text-[10px] font-black py-2.5 px-4 rounded-full flex items-center justify-center animate-pulse shadow-lg shadow-red-200">
          <i className="fas fa-wifi-slash mr-2"></i> SYSTEM OFFLINE • INTERNET REQUIRED
        </div>
      )}

      {analysis.loading ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
          <div className="relative w-32 h-32 mb-8">
            <div className="absolute inset-0 border-8 border-emerald-50 rounded-full"></div>
            <div className="absolute inset-0 border-8 border-[#064e3b] border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-[#064e3b]">
              <i className="fas fa-microscope text-4xl animate-pulse"></i>
            </div>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tighter">AI Diagnosis In Progress</h2>
          <p className="text-sm text-slate-500 mt-2 font-medium max-w-[220px] mx-auto leading-relaxed">
            Running pathology matching against JK Paper forestry database...
          </p>
        </div>
      ) : analysis.result && analysis.image ? (
        <div className="animate-in fade-in duration-500">
          <AnalysisResult result={analysis.result} image={analysis.image} onReset={resetAnalysis} />
        </div>
      ) : (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-500">
          <section className="text-center pt-4">
            <h2 className="text-6xl font-black text-slate-900 leading-tight tracking-tighter">JK EucaScan</h2>
            <p className="text-slate-400 mt-2 font-black uppercase tracking-[0.3em] text-[10px]">Eucalyptus Field Pathology AI</p>
          </section>

          {analysis.error && (
            <div className="bg-red-50 border-2 border-red-100 p-5 rounded-[2.5rem] text-red-800 text-xs flex items-center space-x-4 animate-in shake duration-500">
              <i className="fas fa-exclamation-circle text-2xl text-red-500"></i>
              <span className="font-bold leading-tight">{analysis.error}</span>
            </div>
          )}

          <div className="grid gap-6">
            <div className="bg-white p-4 rounded-[3.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
              <button
                onClick={() => setIsCameraOpen(true)}
                disabled={!isOnline}
                className={`group w-full flex items-center space-x-6 p-8 rounded-[3rem] transition-all active:scale-[0.95] ${
                  isOnline ? 'bg-[#064e3b] text-white shadow-2xl shadow-emerald-900/40' : 'bg-slate-100 text-slate-400'
                }`}
              >
                <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                  <i className="fas fa-camera text-4xl"></i>
                </div>
                <div className="text-left">
                  <span className="block text-3xl font-black tracking-tighter">Start Scan</span>
                  <span className="text-[10px] opacity-60 font-black block mt-1 uppercase tracking-widest">Field Camera Active</span>
                </div>
              </button>

              <label className={`w-full flex items-center space-x-6 p-8 mt-4 rounded-[3rem] transition-all active:scale-[0.95] cursor-pointer group ${
                isOnline ? 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100' : 'opacity-50'
              }`}>
                <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} disabled={!isOnline} />
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-md border border-emerald-100 group-hover:scale-105 transition-transform">
                  <i className="fas fa-file-upload text-3xl text-emerald-700"></i>
                </div>
                <div className="text-left">
                  <span className="block text-2xl font-black tracking-tighter text-emerald-950">Upload Photo</span>
                  <span className="text-[10px] text-emerald-600/70 font-black block mt-1 uppercase tracking-widest">Analyze Gallery</span>
                </div>
              </label>
            </div>

            <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-50 rounded-full -mr-24 -mt-24 opacity-30"></div>
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 relative">
                Field Protocols
              </h3>
              <div className="space-y-6 relative">
                {[
                  { icon: 'fa-sun', text: 'Ensure leaf is in direct, bright sunlight for best results.' },
                  { icon: 'fa-compress-arrows-alt', text: 'Focus on the transition zone between healthy and diseased tissue.' },
                  { icon: 'fa-signal', text: 'Requires 4G/5G data for AI-powered pathology matching.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-5">
                    <div className="w-10 h-10 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center text-sm shrink-0 shadow-sm">
                      <i className={`fas ${item.icon}`}></i>
                    </div>
                    <p className="text-xs font-bold text-slate-600 leading-relaxed mt-1">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center pb-6">
              <button 
                onClick={() => setShowInstallGuide(true)}
                className="px-8 py-3 bg-slate-100 text-[10px] font-black text-slate-400 rounded-full uppercase tracking-widest flex items-center space-x-2 active:scale-95 transition-all"
              >
                <i className="fas fa-plus"></i>
                <span>Add to Home Screen</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {isCameraOpen && <CameraScanner onCapture={handleCapture} onCancel={() => setIsCameraOpen(false)} />}
      
      {showInstallGuide && <InstallGuide onClose={() => setShowInstallGuide(false)} />}
    </Layout>
  );
};

export default App;