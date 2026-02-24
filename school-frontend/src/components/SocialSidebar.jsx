import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

const SocialSidebar = () => {
    const socials = [
        { icon: <Facebook size={20} />, label: "Facebook", color: "hover:bg-[#1877F2]", link: "#" },
        { icon: <Instagram size={20} />, label: "Instagram", color: "hover:bg-[#E4405F]", link: "#" },
        { icon: <Twitter size={20} />, label: "Twitter", color: "hover:bg-[#1DA1F2]", link: "#" },
        { icon: <Youtube size={20} />, label: "YouTube", color: "hover:bg-[#CD201F]", link: "#" },
        { icon: <Linkedin size={20} />, label: "LinkedIn", color: "hover:bg-[#0A66C2]", link: "#" },
    ];

    return (
        <div className="hidden lg:flex fixed left-0 top-1/2 -translate-y-1/2 z-[90] flex-col">
            {socials.map((social, index) => (
                <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
            group relative flex items-center justify-center
            w-12 h-12 bg-blue-700 text-white transition-all duration-300
            ${social.color} first:border-t-0 border-t border-white/10
          `}
                >
                    {/* Icon */}
                    <div className="z-10 transition-transform group-hover:scale-110">
                        {social.icon}
                    </div>

                    {/* Label Tooltip (Strictly Rectangular) */}
                    <span className="absolute left-full px-4 py-2 ml-2 bg-neutral text-white text-[10px] font-black uppercase tracking-widest opacity-0 invisible -translate-x-2 group-hover:opacity-100 group-hover:visible group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
                        {social.label}
                    </span>

                    {/* Rectangular Accent Line */}
                    <div className="absolute left-0 w-0 h-full bg-white/20 group-hover:w-1 transition-all"></div>
                </a>
            ))}
        </div>
    );
};

export default SocialSidebar;