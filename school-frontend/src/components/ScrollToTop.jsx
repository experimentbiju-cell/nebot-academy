import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled down
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <div className="fixed bottom-8 right-8 z-[100]">
            <button
                onClick={scrollToTop}
                className={`
          group relative flex items-center justify-center
          w-12 h-12 bg-blue-600 text-white shadow-2xl transition-all duration-500
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}
          hover:bg-[#0f172a] active:scale-95
        `}
                title="Go to Top"
            >
                {/* Rectangular Border Animation */}
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/50 transition-all duration-300"></div>

                <ArrowUp className="size-6 transition-transform group-hover:-translate-y-1" />
            </button>
        </div>
    );
};

export default ScrollToTop;