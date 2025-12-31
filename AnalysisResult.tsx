import React from 'react';
import { DiagnosticResult } from './types';

interface AnalysisResultProps {
  result: DiagnosticResult;
  image: string;
  onReset: () => void;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, image, onReset }) => {
  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case 'Low': return 'bg-blue-100 text-blue-800';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Disease': return 'fa-virus';
      case 'Deficiency': return 'fa-flask';
      case 'Pest': return 'fa-bug';
      case 'Healthy': return 'fa-check-circle';
      case 'Other': return 'fa-times-circle';
      default: return 'fa-info-circle';
    }
  };

  const isEucalyptus = result.type !== 'Other';

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
        <div className="relative h-64 sm:h-80 w-full">
          <img src={image} alt="Analyzed specimen" className="w-full h-full object-cover" />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
            <h2 className="text-2xl font-bold">{result.conditionName}</h2>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${getSeverityColor(result.severity)}`}>
                {isEucalyptus ? `${result.severity} Priority` : 'N/A'}
              </span>
              <span className="text-sm opacity-90">{(result.confidence * 100).toFixed(0)}% Match</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${result.type === 'Healthy' ? 'bg-emerald-100 text-emerald-600' : result.type === 'Other' ? 'bg-slate-100 text-slate-600' : 'bg-red-50 text-red-600'}`}>
              <i className={`fas ${getTypeIcon(result.type)} text-xl`}></i>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase">Classification</p>
              <p className="font-semibold text-slate-900">{isEucalyptus ? result.type : 'Non-Target Species'}</p>
            </div>
          </div>

          <p className="text-slate-600 leading-relaxed italic mb-6">"{result.description}"</p>

          {isEucalyptus ? (
            <div className="grid md:grid-cols-2 gap-6">
              <section>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center">
                  <i className="fas fa-eye mr-2 text-emerald-500"></i> Observations
                </h3>
                <ul className="space-y-2">
                  {result.symptoms.map((s, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-600">
                      <span className="text-emerald-500 mr-2">•</span> {s}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center">
                  <i className="fas fa-question-circle mr-2 text-emerald-500"></i> Likely Causes
                </h3>
                <ul className="space-y-2">
                  {result.causes.map((c, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-600">
                      <span className="text-emerald-500 mr-2">•</span> {c}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : (
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
              <i className="fas fa-leaf text-slate-300 text-3xl mb-3"></i>
              <p className="text-sm text-slate-500 font-medium">
                This tool is specialized for Eucalyptus health. Analysis for other species or objects is not supported.
              </p>
            </div>
          )}
        </div>
      </div>

      {isEucalyptus && (
        <div className="bg-emerald-800 text-white rounded-2xl shadow-xl overflow-hidden p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <i className="fas fa-clipboard-check mr-3"></i> Management Plan
          </h3>

          <div className="space-y-6">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <h4 className="font-bold text-emerald-300 mb-2 flex items-center">
                <i className="fas fa-bolt mr-2"></i> Immediate Actions
              </h4>
              <ul className="space-y-2">
                {result.immediateActions.map((a, i) => (
                  <li key={i} className="flex items-start text-sm">
                    <span className="text-emerald-300 mr-2">•</span> {a}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-emerald-100 mb-2">Long-term Strategies</h4>
              <ul className="space-y-2">
                {result.longTermManagement.map((m, i) => (
                  <li key={i} className="flex items-start text-sm opacity-90">
                    <span className="mr-2 text-emerald-400">→</span> {m}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10">
              <h4 className="font-bold text-emerald-100 mb-2 italic">Pro-active Prevention</h4>
              <div className="flex flex-wrap gap-2">
                {result.preventionTips.map((t, i) => (
                  <span key={i} className="bg-emerald-700 text-emerald-100 px-3 py-1 rounded-full text-xs font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={onReset}
        className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-all shadow-lg active:scale-95 flex items-center justify-center"
      >
        <i className="fas fa-redo mr-2"></i> {isEucalyptus ? 'Scan New Specimen' : 'Try Again'}
      </button>
    </div>
  );
};