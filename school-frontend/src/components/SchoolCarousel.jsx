import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SimpleSchoolCarousel = () => {
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1470",
      title: "Welcome to Nebot Academy",
      desc: "Nurturing excellence in education since 2024."
    },
    {
      url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1532",
      title: "Modern STEM Labs",
      desc: "Empowering students with hands-on technology."
    },
    {
      url: "https://images.unsplash.com/photo-1577891729319-f4871c674d01?q=80&w=1470",
      title: "Sports & Development",
      desc: "A holistic approach to physical and mental growth."
    }
  ];

  // Auto-play logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full h-[400px] md:h-[600px] bg-black overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image */}
          <img src={slide.url} alt={slide.title} className="w-full h-full object-cover" />
          
          {/* Simple Dark Overlay */}
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center p-6">
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 rounded-none">
                {slide.title}
              </h2>
              <p className="text-lg md:text-xl text-white/80 mb-8">
                {slide.desc}
              </p>
              <button className="bg-primary text-primary-content px-8 py-3 font-bold uppercase tracking-wider rounded-none hover:bg-primary-focus transition-colors">
                Explore Now
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Manual Controls */}
      <button 
        onClick={() => setCurrent(current === 0 ? slides.length - 1 : current - 1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 text-white/50 hover:text-white transition-colors"
      >
        <ChevronLeft size={48} />
      </button>
      <button 
        onClick={() => setCurrent(current === slides.length - 1 ? 0 : current + 1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 text-white/50 hover:text-white transition-colors"
      >
        <ChevronRight size={48} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <div 
            key={i}
            className={`h-1 w-12 transition-colors ${i === current ? "bg-primary" : "bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default SimpleSchoolCarousel;