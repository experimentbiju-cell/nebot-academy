import React from 'react';
import { Megaphone } from 'lucide-react';

const NoticeTicker = () => {
    const notices = [
        "Admission open for the Academic Session 2026-27. Apply now!",
        "Final examination results for Class X and XII will be declared on March 15th.",
        "Nebot Academy wins the Inter-School Robotics Championship 2026.",
        "Parent-Teacher Meeting (PTM) scheduled for this Saturday at 10:00 AM."
    ];

    return (
        <div className="bg-primary text-primary-content h-12 flex items-center overflow-hidden border-b border-white/10">
            {/* Static Label */}
            <div className="bg-primary px-4 h-full flex items-center gap-2 z-20 shadow-[10px_0_15px_rgba(0,0,0,0.2)] font-bold uppercase tracking-widest text-sm border-r border-white/20">
                <Megaphone className="size-4 animate-pulse" />
                <span className="whitespace-nowrap">Latest News</span>
            </div>

            {/* Scrolling Content */}
            <div className="relative flex-1 overflow-hidden h-full flex items-center">
                <div className="animate-marquee whitespace-nowrap flex items-center gap-20">
                    {/* We repeat the notices twice to create a seamless loop */}
                    <div className="flex gap-20 items-center">
                        {notices.map((notice, index) => (
                            <span key={index} className="text-sm md:text-base font-medium">
                                {notice}
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-20 items-center">
                        {notices.map((notice, index) => (
                            <span key={`dup-${index}`} className="text-sm md:text-base font-medium">
                                {notice}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tailwind CSS for the animation */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}} />
        </div>
    );
};

export default NoticeTicker;