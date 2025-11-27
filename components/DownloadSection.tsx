import React from 'react';
import { DownloadCardConfig } from '../types';
import { Download, FileBox, Server } from 'lucide-react';

interface DownloadSectionProps {
  downloads: DownloadCardConfig[];
  id?: string;
}

const DownloadSection: React.FC<DownloadSectionProps> = ({ downloads, id }) => {
  return (
    <div id={id} className="w-full max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">Download Links</h2>
        <p className="text-gray-400">Select a version to start your download</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {downloads.map((item, index) => (
          <div 
            key={index} 
            className={`relative rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 ${
              item.recommended 
                ? 'bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.15)]' 
                : 'glass-panel border border-white/5 hover:border-white/10'
            }`}
          >
            {item.recommended && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-slate-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                Recommended
              </div>
            )}

            <div className="flex flex-col h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-slate-950 p-3 rounded-xl">
                  <FileBox size={24} className={item.recommended ? "text-green-400" : "text-gray-400"} />
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 uppercase">Size</div>
                  <div className="font-mono text-gray-300">{item.size}</div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                {item.title}
              </h3>
              
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                <span className="bg-white/5 px-2 py-0.5 rounded text-xs">v{item.version}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Server size={12}/> Global Server</span>
              </div>

              <div className="mt-auto">
                <button 
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${
                    item.recommended 
                      ? 'bg-green-500 hover:bg-green-400 text-slate-900 shadow-lg shadow-green-900/20' 
                      : 'bg-slate-700 hover:bg-slate-600 text-white'
                  }`}
                >
                  <Download size={20} />
                  Download {item.buttonText}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DownloadSection;