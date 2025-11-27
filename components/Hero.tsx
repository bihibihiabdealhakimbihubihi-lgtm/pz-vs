import React from 'react';
import { CheckCircle2, Star, ShieldCheck, Calendar, Download } from 'lucide-react';
import { GameInfo } from '../types';

interface HeroProps {
  info: GameInfo;
  onDownloadClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ info, onDownloadClick }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-8 pb-4">
      <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden border-t border-white/10 shadow-2xl">
        {/* Background Accent */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
          {/* Icon */}
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden shadow-lg border-2 border-white/10 relative group">
               <img 
                 src={info.gameIconUrl} 
                 alt={info.title} 
                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
               />
               <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl"></div>
            </div>
          </div>

          {/* Details */}
          <div className="flex-grow text-center md:text-left space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-bold tracking-wider mb-3 border border-green-500/20">
                <ShieldCheck size={14} />
                VERIFIED & SECURE
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-2">
                {info.title}
              </h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1 text-yellow-400">
                  <Star size={16} fill="currentColor" /> {info.rating}
                </span>
                <span>{info.reviews} Reviews</span>
                <span className="w-1 h-1 rounded-full bg-gray-600 self-center"></span>
                <span>{info.downloads} Downloads</span>
              </div>
            </div>

            {/* Grid Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-white/5">
              <div className="text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Version</p>
                <p className="font-semibold text-gray-200">{info.version}</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Size</p>
                <p className="font-semibold text-gray-200">{info.size}</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Developer</p>
                <p className="font-semibold text-green-400 truncate">{info.developer}</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Updated</p>
                <div className="flex items-center justify-center md:justify-start gap-1 font-semibold text-gray-200">
                   <Calendar size={14} className="text-gray-400"/> {info.updatedDate}
                </div>
              </div>
            </div>

            {/* Main CTA */}
            <div className="pt-2">
              <button 
                onClick={onDownloadClick}
                className="w-full md:w-auto px-8 py-4 bg-green-500 hover:bg-green-400 text-slate-900 font-bold text-lg rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Download size={24} />
                GO TO DOWNLOAD
              </button>
              <p className="text-xs text-gray-500 mt-3 flex items-center justify-center md:justify-start gap-1">
                <CheckCircle2 size={12} className="text-green-500" />
                100% Virus-Free • Checked by Likomy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;