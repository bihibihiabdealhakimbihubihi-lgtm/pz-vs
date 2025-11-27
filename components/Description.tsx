import React from 'react';
import { DescriptionConfig } from '../types';
import { Zap } from 'lucide-react';

interface DescriptionProps {
  config: DescriptionConfig;
}

const Description: React.FC<DescriptionProps> = ({ config }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/5">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          {config.title}
          <div className="h-px flex-grow bg-gradient-to-r from-green-500/50 to-transparent"></div>
        </h2>
        
        <div className="text-gray-300 leading-relaxed space-y-4 mb-8 text-base md:text-lg">
          <p>{config.content}</p>
        </div>

        <div className="bg-slate-950/50 rounded-2xl p-6 border border-white/5">
          <h3 className="text-lg font-bold text-green-400 mb-4 uppercase tracking-wide">MOD Features</h3>
          <ul className="space-y-4">
            {config.keyFeatures.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                    <Zap size={14} fill="currentColor" />
                  </div>
                </div>
                <span className="text-gray-300">
                  <span className="font-semibold text-white">{feature.split(':')[0]}:</span>
                  {feature.split(':')[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Description;