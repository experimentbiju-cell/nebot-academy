import React from 'react';
import { Trophy, Star, TrendingUp, Award } from 'lucide-react';

const SuccessStories = () => {
    const stories = [
        {
            name: "Rahul Sharma",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1374&auto=format&fit=crop",
            achievement: "98.4% in CBSE Class XII",
            year: "Batch of 2025",
            category: "Academic Topper",
            desc: "Currently pursuing Computer Science at IIT Delhi, Rahul set a record for the highest score in Mathematics in the Kokrajhar district.",
            icon: <Star className="size-4" />
        },
        {
            name: "Sneha Brahma",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1374&auto=format&fit=crop",
            achievement: "State Level Robotics Winner",
            year: "Grade XI",
            category: "Innovation",
            desc: "Sneha led the team 'Nebot Bots' to victory at the National STEM Olympiad, developing an AI-driven waste management prototype.",
            icon: <Trophy className="size-4" />
        },
        {
            name: "Ankit Narzary",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1374&auto=format&fit=crop",
            achievement: "National Football U-17",
            year: "Batch of 2024",
            category: "Sports",
            desc: "Represented Assam in the National School Games. Ankit credits the academy's sports-first curriculum for his athletic growth.",
            icon: <Award className="size-4" />
        },
        {
            name: "Priya Das",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1470&auto=format&fit=crop",
            achievement: "Young Scientist Award",
            year: "Grade IX",
            category: "Science",
            desc: "Awarded by the Department of Science & Technology for her research on sustainable irrigation methods for local farmers.",
            icon: <TrendingUp className="size-4" />
        }
    ];

    return (
        <section className="py-24 bg-base-200 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-2 block">
                            Legacy of Excellence
                        </span>
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-base-content leading-none">
                            Success <span className="text-primary">Stories</span>
                        </h2>
                    </div>
                    <p className="text-base-content/60 font-medium md:text-right max-w-sm">
                        Highlighting the outstanding achievements of our students in various fields.
                    </p>
                </div>

                {/* Stories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stories.map((story, index) => (
                        <div
                            key={index}
                            className="bg-base-100 border border-base-content/5 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group overflow-hidden"
                        >
                            {/* Person Image Container */}
                            <div className="relative h-64 w-full overflow-hidden bg-base-300">
                                <img
                                    src={story.image}
                                    alt={story.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                />
                                {/* Category Badge Over Image */}
                                <div className="absolute bottom-0 left-0 bg-primary text-primary-content px-4 py-1 text-[10px] font-black uppercase tracking-widest">
                                    {story.category}
                                </div>
                            </div>

                            {/* Details Section */}
                            <div className="p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-xl font-black uppercase tracking-tight">
                                        {story.name}
                                    </h3>
                                    <div className="text-primary">
                                        {story.icon}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <p className="text-xs font-bold text-base-content/50 uppercase tracking-widest mb-1">
                                        {story.year}
                                    </p>
                                    <p className="text-sm font-bold text-primary bg-primary/5 p-2 inline-block w-full border-l-4 border-primary">
                                        🏆 {story.achievement}
                                    </p>
                                </div>

                                <p className="text-sm text-base-content/70 leading-relaxed italic border-t border-base-content/5 pt-4 mt-4">
                                    "{story.desc}"
                                </p>
                            </div>

                            {/* Decorative Accent Line */}
                            <div className="h-1.5 w-full bg-base-200">
                                <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-700"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Call to Action */}
                <div className="mt-16 text-center">
                    <button className="bg-base-content text-base-100 px-12 py-5 font-black uppercase tracking-[0.2em] text-xs hover:bg-primary hover:text-white transition-all shadow-xl rounded-none">
                        Explore All Alumni
                    </button>
                </div>

            </div>
        </section>
    );
};

export default SuccessStories;