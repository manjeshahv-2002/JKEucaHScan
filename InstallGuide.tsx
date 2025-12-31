import React from 'react';

export const InstallGuide: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-black text-slate-900">Install JK EucaScan</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
              <i className="fab fa-apple text-xl"></i>
            </div>
            <div>
              <p className="font-bold text-slate-800">For iPhone (Safari)</p>
              <p className="text-sm text-slate-500">Tap the <span className="inline-block bg-slate-100 px-2 py-0.5 rounded italic font-bold text-blue-600"><i className="fas fa-share-square"></i> Share</span> button at the bottom, then scroll and select <span className="font-bold text-slate-700">"Add to Home Screen"</span>.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
              <i className="fab fa-android text-xl"></i>
            </div>
            <div>
              <p className="font-bold text-slate-800">For Android (Chrome)</p>
              <p className="text-sm text-slate-500">Tap the <span className="inline-block bg-slate-100 px-2 py-0.5 rounded italic font-bold text-emerald-600"><i className="fas fa-ellipsis-v"></i> Menu</span> icon in the corner, then select <span className="font-bold text-slate-700">"Install App"</span> or <span className="font-bold text-slate-700">"Add to Home Screen"</span>.</p>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl flex items-center space-x-3">
            <i className="fas fa-magic text-emerald-500"></i>
            <p className="text-xs text-slate-600 font-medium">Installing the app provides a full-screen experience and faster access in the field.</p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-8 py-4 bg-[#064e3b] text-white rounded-xl font-bold shadow-lg shadow-emerald-900/20 active:scale-95 transition-all"
        >
          Got it, thanks!
        </button>
      </div>
    </div>
  );
};