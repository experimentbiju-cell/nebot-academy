import React, { useState } from 'react';
import { Bell, Calendar as CalendarIcon, ExternalLink, ChevronRight } from 'lucide-react';

const EventSection = () => {
    // Example Event Data (This would come from your MongoDB later)
    const events = [
        { date: 15, month: "Mar", title: "Annual Sports Meet", color: "bg-blue-500", detail: "Inter-house competitions start at 9:00 AM." },
        { date: 22, month: "Mar", title: "Science Exhibition", color: "bg-green-500", detail: "Showcasing STEM projects in the main hall." },
        { date: 28, month: "Mar", title: "Parent Teacher Meet", color: "bg-amber-500", detail: "Mandatory meeting for all Grade X parents." },
        { date: 5, month: "Apr", title: "Final Examinations", color: "bg-red-500", detail: "Official CBSE pattern exams begin." },
    ];

    const notices = [
        "Admission portal for session 2026-27 is now active.",
        "Summer uniform transition starts from April 1st.",
        "Bus route #4 will be delayed by 20 minutes this week.",
        "New robotics workshop registration starts tomorrow.",
        "Scholarship test results for Grade VIII are out now."
    ];

    return (
        <section className="py-20 bg-base-100 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

                {/* LEFT: Sliding Notice Board */}
                <div className="lg:w-1/3 bg-base-200 border-t-4 border-primary p-8 relative overflow-hidden flex flex-col h-[500px]">
                    <div className="flex items-center gap-3 mb-8 border-b border-base-content/10 pb-4">
                        <Bell className="text-primary animate-bounce" />
                        <h2 className="text-2xl font-black uppercase tracking-tight">Notice Board</h2>
                    </div>

                    <div className="relative flex-1 overflow-hidden group">
                        <div className="animate-slide-up flex flex-col gap-6 absolute w-full">
                            {/* Notice List (Duplicated for seamless loop) */}
                            {[...notices, ...notices].map((notice, i) => (
                                <div key={i} className="flex gap-4 group/item cursor-pointer">
                                    <div className="min-w-[4px] bg-primary/30 group-hover/item:bg-primary transition-colors"></div>
                                    <p className="text-sm font-medium leading-relaxed hover:text-primary transition-colors">
                                        {notice}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="mt-6 btn btn-primary btn-sm rounded-none w-full uppercase tracking-widest text-xs">
                        View All Notices
                    </button>
                </div>

                {/* RIGHT: Interactive Calendar */}
                <div className="lg:w-2/3 flex flex-col">
                    <div className="flex items-center gap-3 mb-6">
                        <CalendarIcon className="text-primary" />
                        <h2 className="text-2xl font-black uppercase tracking-tight">Academic Calendar</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
                        {events.map((event, index) => (
                            <div
                                key={index}
                                className="group relative bg-base-200 border border-base-content/5 p-6 flex flex-col justify-between hover:bg-base-content hover:text-base-100 transition-all duration-500"
                            >
                                <div>
                                    <div className={`w-12 h-1 mb-6 ${event.color}`}></div>
                                    <span className="text-4xl font-black leading-none">{event.date}</span>
                                    <p className="text-sm font-bold uppercase tracking-widest opacity-60">{event.month}</p>
                                    <h3 className="mt-4 font-black text-sm uppercase leading-tight group-hover:text-primary transition-colors">
                                        {event.title}
                                    </h3>
                                </div>

                                {/* Hover Details Overlay */}
                                <div className="absolute inset-0 bg-primary p-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex flex-col justify-center items-center text-center text-primary-content">
                                    <p className="text-xs font-bold mb-4 leading-relaxed italic">
                                        "{event.detail}"
                                    </p>
                                    <a href="#" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border-b border-white/40 hover:border-white transition-all">
                                        Event Details <ExternalLink className="size-3" />
                                    </a>
                                </div>
                            </div>
                        ))}

                        {/* Placeholder for regular days */}
                        <div className="hidden md:flex bg-base-200/30 border border-dashed border-base-content/10 items-center justify-center">
                            <span className="text-xs font-bold opacity-20 uppercase tracking-widest rotate-90">No Events</span>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between p-4 bg-base-200 border-l-4 border-primary">
                        <p className="text-xs font-bold uppercase tracking-widest opacity-60">Next Holiday: Holi (March 14)</p>
                        <ChevronRight className="size-4 opacity-40" />
                    </div>
                </div>

            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes slide-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-slide-up {
          animation: slide-up 20s linear infinite;
        }
        .animate-slide-up:hover {
          animation-play-state: paused;
        }
      `}} />
        </section>
    );
};

export default EventSection;