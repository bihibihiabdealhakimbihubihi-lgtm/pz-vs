import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Screenshots from './components/Screenshots';
import Description from './components/Description';
import DownloadSection from './components/DownloadSection';
import Footer from './components/Footer';
import { PAGE_CONTENT } from './constants';

const App: React.FC = () => {
  const scrollToDownload = () => {
    const downloadSection = document.getElementById('download-section');
    if (downloadSection) {
      downloadSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white overflow-x-hidden selection:bg-green-500/30 selection:text-green-200">
      {/* Background ambient glow effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[100px] opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] opacity-30"></div>
      </div>

      <div className="relative z-10">
        <Header config={PAGE_CONTENT.header} />
        
        <main className="space-y-6">
          <Hero 
            info={PAGE_CONTENT.pageInfo} 
            onDownloadClick={scrollToDownload}
          />
          
          <Screenshots config={PAGE_CONTENT.screenshots} />
          
          <Description config={PAGE_CONTENT.description} />
          
          <DownloadSection 
            id="download-section" 
            downloads={PAGE_CONTENT.downloads} 
          />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;