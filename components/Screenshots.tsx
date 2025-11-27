import React, { useState, useEffect } from 'react';
import { ScreenshotConfig } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ScreenshotsProps {
  config: ScreenshotConfig;
}

const Screenshots: React.FC<ScreenshotsProps> = ({ config }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % config.images.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, config.images.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false); // Pause auto-play on interaction
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? config.images.length - 1 : prev - 1));
    setIsAutoPlaying(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % config.images.length);
    setIsAutoPlaying(false);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-white mb-6 border-l-4 border-green-500 pl-4">
        {config.title}
      </h2>
      
      <div className="relative group">
        {/* Main Image Container */}
        <div className="overflow-hidden rounded-2xl shadow-2xl bg-slate-800 aspect-video relative border border-white/5">
           {config.images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={img}
                alt={`Screenshot ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
            </div>
          ))}

          {/* Controls Overlay */}
          <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
              onClick={prevSlide}
              className="p-2 rounded-full bg-black/50 hover:bg-green-500 text-white hover:text-slate-900 backdrop-blur-sm transition-all transform hover:scale-110"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              className="p-2 rounded-full bg-black/50 hover:bg-green-500 text-white hover:text-slate-900 backdrop-blur-sm transition-all transform hover:scale-110"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-4 gap-2">
          {config.images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-8 bg-green-500' : 'w-2 bg-slate-700 hover:bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Screenshots;