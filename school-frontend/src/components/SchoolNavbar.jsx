import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Menu, X, GraduationCap, Phone,
    Mail, Search, ChevronDown, Sun, Moon,
    MapPin, Shield
} from 'lucide-react';
import logo from '../image/logo.jpg';

const SchoolNavbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

    useEffect(() => {
        document.querySelector('html').setAttribute('data-theme', theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <header className="w-full bg-base-100 transition-all duration-300">

            {/* 1. TOP UTILITY STRIP */}
            <div className="bg-[#0f172a] text-white py-1.5 px-6 md:px-20 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em]">
                <div className="flex gap-8">
                    <span className="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-pointer">
                        <MapPin size={12} className="text-blue-500" /> Gossaigaon, Assam
                    </span>
                    <span className="hidden lg:flex items-center gap-2 hover:text-blue-400 transition-colors cursor-pointer">
                        <Phone size={12} className="text-blue-500" /> +91 3667 22XXXX
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-2 text-blue-500 border-l border-white/10 pl-4">
                        <Shield size={12} /> CBSE AFFILIATED
                    </span>
                </div>
            </div>

            {/* 2. BRANDING AREA - Compact Scale */}
            <div className="px-6 md:px-20 py-4 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    {/* Circular Logo - Scaled Down */}
                    <div className="relative">
                        <div className="w-16 h-16 md:w-24 md:h-24 bg-white rounded-full border-[4px] border-base-100 shadow-lg flex items-center justify-center overflow-hidden z-20 relative">
                            <img
                                src={logo} // 2. Use the imported variable here
                                alt="Nebot Academy Logo"
                                className="w-[80%] h-[80%] object-contain"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col">
                        {/* NEBOT ACADEMY - Using DaisyUI's base-content for automatic theme coloring */}
                        <h1
                            className="text-2xl md:text-5xl font-bold tracking-tight leading-none text-base-content uppercase"
                            style={{ fontFamily: 'Garamond, "Times New Roman", serif' }}
                        >
                            NEBOT <span className="text-blue-600">ACADEMY</span>
                        </h1>

                        {/* Tagline with theme-adaptive opacity */}
                        <div className="flex items-center gap-3 mt-2">
                            <p
                                className="text-[10px] md:text-sm font-medium tracking-[0.4em] uppercase text-base-content opacity-70"
                                style={{ fontFamily: 'Garamond, "Times New Roman", serif' }}
                            >
                                Excellence in Education
                            </p>
                            {/* A simple blue rectangular accent that works in both themes */}
                            <div className="h-[2px] w-12 bg-blue-600"></div>
                        </div>
                    </div>
                </div>

                {/* Action Controls */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleTheme}
                        className="btn btn-ghost btn-square btn-sm rounded-none border border-slate-200 dark:border-slate-700"
                    >
                        {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
                    </button>

                    <Link to="/portal" className="hidden lg:flex bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 font-black uppercase tracking-widest text-[11px] rounded-none shadow-lg shadow-blue-700/20 transition-all active:scale-95">
                        <GraduationCap size={16} className="mr-2" />
                        Portal
                    </Link>

                    <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden btn btn-ghost btn-square">
                        <Menu size={28} />
                    </button>
                </div>
            </div>

            {/* 3. NAVIGATION BAR - Royal Blue Background */}
            <nav className="hidden lg:block w-full bg-[#1e293b]">
                <div className="max-w-[1400px] mx-auto flex justify-center">
                    <ul className="flex items-center h-12 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                        <li className="h-full">
                            <Link to="/" className="px-8 flex items-center h-full hover:bg-blue-700 transition-all">Home</Link>
                        </li>

                        <li className="h-full group relative">
                            <button className="px-8 flex items-center h-full gap-2 group-hover:bg-blue-700 transition-all uppercase tracking-[0.2em]">
                                Academics <ChevronDown size={12} />
                            </button>
                            <div className="absolute top-full left-0 w-56 bg-[#0f172a] text-white opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[60] shadow-2xl border-t-2 border-blue-600">
                                <Link to="/curriculum" className="block px-6 py-4 hover:bg-blue-700 transition-all">Curriculum</Link>
                                <Link to="/faculty" className="block px-6 py-4 hover:bg-blue-700 transition-all">Our Faculty</Link>
                                <Link to="/calendar" className="block px-6 py-4 hover:bg-blue-700 transition-all">Calendar</Link>
                            </div>
                        </li>

                        <li className="h-full"><Link to="/admissions" className="px-8 flex items-center h-full hover:bg-blue-700 transition-all">Admissions</Link></li>
                        <li className="h-full"><Link to="/campus-life" className="px-8 flex items-center h-full hover:bg-blue-700 transition-all">Campus Life</Link></li>
                        <li className="h-full"><Link to="/contact" className="px-8 flex items-center h-full hover:bg-blue-700 transition-all">Contact</Link></li>
                    </ul>
                </div>
            </nav>

            {/* MOBILE MENU */}
            <div className={`fixed inset-0 z-[100] bg-[#0f172a] text-white transition-all duration-500 flex flex-col p-10 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex justify-between items-center mb-16">
                    <span className="text-xl font-black uppercase tracking-tighter">Menu</span>
                    <button onClick={() => setIsMobileMenuOpen(false)}><X size={32} className="text-blue-500" /></button>
                </div>
                <ul className="flex flex-col gap-8 text-2xl font-black uppercase tracking-widest text-center">
                    <li onClick={() => setIsMobileMenuOpen(false)}><Link to="/">Home</Link></li>
                    <li onClick={() => setIsMobileMenuOpen(false)}><Link to="/admissions">Admissions</Link></li>
                    <li onClick={() => setIsMobileMenuOpen(false)}><Link to="/contact">Contact</Link></li>
                </ul>
                <Link to="/portal" className="mt-auto bg-blue-700 text-white py-5 text-center font-black uppercase tracking-widest text-sm">Portal Login</Link>
            </div>
        </header>
    );
};

export default SchoolNavbar;