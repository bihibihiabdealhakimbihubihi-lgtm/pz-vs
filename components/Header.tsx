import React, { useState } from 'react';
import { Menu, X, Download, ChevronRight } from 'lucide-react';
import { HeaderConfig } from '../types';

interface HeaderProps {
  config: HeaderConfig;
}

const Header: React.FC<HeaderProps> = ({ config }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center neon-glow">
              <span className="font-bold text-slate-900 text-xl">L</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">{config.siteName}</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <nav className="flex items-center space-x-2 text-sm text-gray-400">
              {config.breadcrumb.map((crumb, index) => (
                <React.Fragment key={crumb}>
                  <span className={index === config.breadcrumb.length - 1 ? "text-green-400 font-medium" : "hover:text-white cursor-pointer transition-colors"}>
                    {crumb}
                  </span>
                  {index < config.breadcrumb.length - 1 && <ChevronRight size={14} />}
                </React.Fragment>
              ))}
            </nav>
            <button className="bg-slate-800 hover:bg-slate-700 text-green-400 border border-green-500/30 px-4 py-2 rounded-full text-sm font-semibold transition-all hover:neon-glow flex items-center gap-2">
              <Download size={16} />
              {config.topButton.text}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-panel border-t border-white/5">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400 mb-4">
               {config.breadcrumb.map((crumb, index) => (
                <React.Fragment key={crumb}>
                  <span className={index === config.breadcrumb.length - 1 ? "text-green-400" : ""}>
                    {crumb}
                  </span>
                  {index < config.breadcrumb.length - 1 && <ChevronRight size={14} />}
                </React.Fragment>
              ))}
            </div>
            <button className="w-full bg-slate-800 text-green-400 border border-green-500/30 py-3 rounded-xl font-bold flex items-center justify-center gap-2">
              <Download size={18} />
              {config.topButton.text}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;