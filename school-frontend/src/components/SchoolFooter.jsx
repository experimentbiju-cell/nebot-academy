import React from 'react';
import { Link } from 'react-router-dom';
import {
    School, Facebook, Twitter, Instagram, Youtube,
    ArrowRight, ShieldCheck, Globe, GraduationCap
} from 'lucide-react';

const SchoolFooter = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-[#0a0a0a] text-white border-t-8 border-blue-700 overflow-hidden">

            {/* 1. TOP ACTION BAR - Full Width */}
            <div className="w-full bg-blue-700 py-8 px-6 md:px-20 flex flex-col lg:flex-row justify-between items-center gap-6">
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white">
                    Ready to join our community?
                </h2>
                <div className="flex gap-4">
                    <Link to="/admissions" className="bg-black text-white px-8 py-4 font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">
                        Apply for Admission
                    </Link>
                    <Link to="/contact" className="border-2 border-black text-black px-8 py-4 font-black uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all">
                        Contact Desk
                    </Link>
                </div>
            </div>

            <div className="max-w-[1600px] mx-auto px-6 md:px-20 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-32">

                    {/* Column 1: Brand Identity */}
                    <div className="space-y-8">
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <div className="bg-blue-700 p-2.5">
                                    <School className="size-7 text-white" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl font-black tracking-tighter leading-none">NEBOT</span>
                                    <span className="text-blue-500 text-[10px] font-bold tracking-[0.3em] uppercase">Academy</span>
                                </div>
                            </div>
                            <p className="text-sm leading-relaxed text-gray-400 mt-4 max-w-sm">
                                Redefining education in Gossaigaon. We focus on STEM-driven pedagogy and character development to build the next generation of global citizens.
                            </p>
                        </div>

                        <div className="flex gap-3">
                            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                                <a key={i} href="#" className="p-3 bg-white/5 hover:bg-blue-700 hover:text-white transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Academic Excellence */}
                    <div className="space-y-8">
                        <h4 className="text-xs font-black uppercase tracking-[0.4em] text-blue-500">Academic Excellence</h4>
                        <ul className="space-y-4">
                            {['Foundation Stage', 'Preparatory School', 'Middle School', 'Senior Secondary', 'Curriculum PDF'].map((item) => (
                                <li key={item}>
                                    <Link to="#" className="text-sm font-medium text-gray-400 hover:text-white hover:translate-x-2 transition-all flex items-center gap-3 group">
                                        <div className="w-0 h-[1px] bg-blue-600 group-hover:w-4 transition-all"></div>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Administration & Portals */}
                    <div className="space-y-8">
                        <h4 className="text-xs font-black uppercase tracking-[0.4em] text-blue-500">Administration</h4>
                        <div className="grid grid-cols-1 gap-4">
                            {['Student Portal', 'Parent Login', 'Staff Directory', 'Examination Cell'].map((item) => (
                                <Link key={item} to="#" className="text-sm font-medium text-gray-400 hover:text-white flex items-center justify-between group border-b border-white/5 pb-2">
                                    {item}
                                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-blue-500" />
                                </Link>
                            ))}
                            <Link to="/portal" className="mt-4 flex items-center justify-center gap-2 bg-white/5 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all">
                                <GraduationCap size={16} /> Portal Login
                            </Link>
                        </div>
                    </div>

                </div>
            </div>

            {/* 2. Bottom Copyright Bar */}
            <div className="w-full bg-black py-10 px-6 md:px-20 border-t border-white/5">
                <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-8 text-[10px] font-black uppercase tracking-widest text-gray-500">
                        <p>© {currentYear} NEBOT ACADEMY GOSSAIGAON</p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-500">
                            <ShieldCheck size={16} />
                            <span>CBSE Affiliated</span>
                        </div>
                        <div className="h-8 w-[1px] bg-white/10"></div>
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500">
                            <Globe size={16} />
                            <span>English Medium</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
        
    );
};

export default SchoolFooter;