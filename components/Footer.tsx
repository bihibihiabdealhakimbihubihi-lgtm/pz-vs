import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 mt-8 border-t border-white/5 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">
          © 2025 likomy.site — All rights reserved.
        </p>
        <div className="mt-4 flex justify-center gap-6 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-400 transition-colors">DMCA</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;