import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-[#064e3b] text-white shadow-xl sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg">
              <i className="fas fa-tree text-[#064e3b] text-xl"></i>
            </div>
            <div>
              <h1 className="font-black text-xl tracking-tighter leading-none">JK EucaScan</h1>
              <span className="text-[9px] font-bold text-emerald-300 uppercase tracking-widest">Precision Forestry</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
             <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></div>
             <span className="text-[10px] font-black uppercase tracking-widest opacity-60">System Online</span>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-6 md:p-8">
        {children}
      </main>

      <footer className="py-10 text-center border-t border-slate-200 mt-auto">
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">
          JK Paper Limited • Forestry R&D
        </p>
      </footer>
    </div>
  );
};