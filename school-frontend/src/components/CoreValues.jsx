import React from 'react';
import { ShieldCheck, Lightbulb, Target, Users, ArrowUpRight } from 'lucide-react';

const CoreValues = () => {
    const values = [
        {
            no: "01",
            icon: <Target className="size-6" />,
            title: "Academic Excellence",
            desc: "Striving for the highest standards in education through rigorous curricula and dedicated mentorship."
        },
        {
            no: "02",
            icon: <ShieldCheck className="size-6" />,
            title: "Integrity & Honor",
            desc: "Nurturing character, honesty, and a strong sense of moral responsibility in every student."
        },
        {
            no: "03",
            icon: <Lightbulb className="size-6" />,
            title: "Innovation",
            desc: "Encouraging creative thinking and embracing modern technology to solve real-world problems."
        },
        {
            no: "04",
            icon: <Users className="size-6" />,
            title: "Global Community",
            desc: "Fostering an inclusive environment where diversity is celebrated and every voice matters."
        }
    ];

    return (
        <section className="bg-base-100 overflow-hidden">
            <div className="flex flex-col lg:flex-row min-h-[600px]">

                {/* Left Side: Strategic Branding */}
                <div className="lg:w-1/3 bg-base-content text-base-100 p-12 md:p-20 flex flex-col justify-between relative overflow-hidden">
                    {/* Decorative Watermark */}
                    <div className="absolute -bottom-10 -left-10 text-[12rem] font-black opacity-5 select-none uppercase italic">
                        Nebot
                    </div>

                    <div className="relative z-10">
                        <div className="w-16 h-1 bg-primary mb-8"></div>
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                            The Pillars <br />
                            <span className="text-primary italic">Of Our</span> <br />
                            Academy
                        </h2>
                    </div>

                    <div className="relative z-10 mt-12 lg:mt-0">
                        <p className="text-base-100/60 font-medium max-w-xs mb-8">
                            We don't just teach students; we build the foundation for a lifetime of success and character.
                        </p>
                        <button className="flex items-center gap-4 text-sm font-bold tracking-[0.3em] uppercase group">
                            Our Mission <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Right Side: Interactive Value Grid */}
                <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2">
                    {values.map((v, i) => (
                        <div
                            key={i}
                            className={`p-12 md:p-16 flex flex-col justify-between group transition-all duration-500 border-base-content/5 
                ${i % 2 === 0 ? "md:border-r" : ""} 
                ${i < 2 ? "border-b" : ""}`}
                        >
                            <div>
                                <div className="flex justify-between items-start mb-12">
                                    <div className="p-3 bg-base-200 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                        {v.icon}
                                    </div>
                                    <span className="text-4xl font-black text-base-content/5 group-hover:text-primary/20 transition-colors">
                                        {v.no}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-black uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
                                    {v.title}
                                </h3>
                                <p className="text-base-content/60 leading-relaxed group-hover:text-base-content transition-colors">
                                    {v.desc}
                                </p>
                            </div>

                            <div className="mt-8 overflow-hidden h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-500"></div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default CoreValues;