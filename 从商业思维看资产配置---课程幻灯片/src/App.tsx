/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { slides } from './data/slides';
import SlideRenderer from './components/SlideRenderer';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showGrid, setShowGrid] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1 < slides.length ? prev + 1 : prev));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setShowGrid(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'Enter') {
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        prevSlide();
      } else if (e.key === 'g') {
        setShowGrid((prev) => !prev);
      } else if (e.key === 'Escape') {
        setShowGrid(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black select-none">
      {/* Slide Container */}
      <div className="relative w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <SlideRenderer slide={slides[currentIndex]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Controls */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 z-50">
        <button
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed backdrop-blur-sm transition-all active:scale-95"
          id="prev-btn"
        >
          <ChevronLeft size={24} />
        </button>
        
        <button
          onClick={() => setShowGrid(true)}
          className="flex items-center gap-3 px-6 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-sm transition-all group"
          id="index-btn"
        >
          <LayoutGrid size={20} className="group-hover:rotate-90 transition-transform duration-500" />
          <span className="text-sm font-medium tracking-widest uppercase">
            {currentIndex + 1} / {slides.length}
          </span>
        </button>

        <button
          onClick={nextSlide}
          disabled={currentIndex === slides.length - 1}
          className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed backdrop-blur-sm transition-all active:scale-95"
          id="next-btn"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Grid Overview Overlay */}
      <AnimatePresence>
        {showGrid && (
          <div 
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl p-8 md:p-16 overflow-y-auto"
            onClick={() => setShowGrid(false)}
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-3xl font-display font-medium">课程大纲</h2>
                <button className="text-apple-text/40 hover:text-apple-text text-sm uppercase tracking-widest">点击任意处关闭</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {slides.map((slide, i) => (
                  <div
                    key={slide.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      goToSlide(i);
                    }}
                    className={`aspect-video rounded-xl border flex flex-col p-4 cursor-pointer transition-all hover:scale-105 ${
                      i === currentIndex 
                        ? 'bg-apple-blue/20 border-apple-blue font-bold shadow-lg shadow-apple-blue/20' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-[10px] opacity-40 mb-2">{slide.pageNumber}</div>
                    <div className="text-xs line-clamp-2 leading-relaxed">{slide.title.replace('\n', ' ')}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Hotkeys indicator */}
      <div className="fixed top-8 left-8 opacity-20 hover:opacity-100 transition-opacity z-50 text-[10px] uppercase tracking-[0.3em] font-mono pointer-events-none hidden md:block">
        Use Arrows or Space to navigate · 'G' for Overview
      </div>
    </main>
  );
}
