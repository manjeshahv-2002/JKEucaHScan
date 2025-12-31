import React from 'react';

export const DeploymentGuide: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-[3rem] p-10 shadow-2xl animate-slide-up relative my-8">
        <button onClick={onClose} className="absolute top-8 right-8 text-slate-300 hover:text-slate-600 p-2">
          <i className="fas fa-times text-2xl"></i>
        </button>

        <div className="space-y-10">
          <header className="text-center">
            <div className="w-20 h-20 bg-emerald-600 text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-emerald-200 mx-auto mb-6">
              <i className="fas fa-rocket text-4xl"></i>
            </div>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">Production Path</h3>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mt-4">Fix "File Not Found" & Build APK</p>
          </header>

          <div className="space-y-8">
            <section className="relative">
              <div className="flex items-start space-x-6">
                <div className="bg-slate-900 text-white w-10 h-10 rounded-full flex items-center justify-center font-black italic shrink-0 shadow-lg">1</div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs mb-2">Step 1: Download the Source</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    The code editor link is <span className="text-red-600 font-black">Temporary</span>. You need a permanent home. 
                    Copy all the code files into a <span className="font-bold">GitHub</span> repository or a zip folder.
                  </p>
                </div>
              </div>
            </section>

            <section className="relative">
              <div className="flex items-start space-x-6">
                <div className="bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-black italic shrink-0 shadow-lg">2</div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs mb-2">Step 2: Host on Vercel</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Create a free account on <span className="font-black text-blue-600 underline">Vercel.com</span> or <span className="font-black text-blue-600 underline">Netlify.com</span>. 
                    Import your project. They will give you a <span className="font-bold">REAL URL</span> (e.g., <code className="bg-slate-100 px-1 rounded">eucascan.vercel.app</code>) that works in Chrome forever.
                  </p>
                </div>
              </div>
            </section>

            <section className="relative">
              <div className="flex items-start space-x-6">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-black italic shrink-0 shadow-lg">3</div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs mb-2">Step 3: Convert to APK</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Once you have your <span className="font-black">Vercel URL</span>, go to <span className="font-black text-emerald-600 underline">PWABuilder.com</span>. 
                    Enter your URL, click <span className="font-bold">"Package for Store"</span> and download the <span className="font-bold">Android APK</span>. 
                    Send this file to your field staff via WhatsApp.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-200">
             <div className="flex items-center space-x-3 mb-3">
               <i className="fas fa-lightbulb text-amber-500"></i>
               <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pro Tip</h5>
             </div>
             <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
               For staff, skip the APK! Just have them open your <span className="font-bold">Vercel link</span> in Chrome and tap <span className="font-bold">"Add to Home Screen"</span>. 
               It works exactly like an app and updates automatically!
             </p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-10 py-5 bg-[#064e3b] text-white rounded-3xl font-black shadow-2xl shadow-emerald-900/40 active:scale-95 transition-all text-lg"
        >
          I UNDERSTAND
        </button>
      </div>
    </div>
  );
};