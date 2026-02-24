import React from 'react';
import { ArrowRight } from 'lucide-react';

const AboutSection = () => {
    return (
        <section className="py-16 md:py-24 bg-base-100 px-6 md:px-12 lg:px-24">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 max-w-7xl mx-auto">

                {/* Left Section: Text Content */}
                <div className="flex-1 space-y-6 order-2 lg:order-1">
                    <div className="space-y-2">
                        <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">
                            Established 2024
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-base-content leading-tight">
                            Empowering Minds at <br />
                            <span className="text-primary">Nebot Academy</span>
                        </h2>
                    </div>

                    <p className="text-lg text-base-content/70 leading-relaxed">
                        Nebot Academy is committed to providing a holistic education that balances academic
                        rigor with creative exploration. Located in the heart of Gossaigaon, we offer a
                        modern curriculum designed to prepare students for the challenges of a global future.
                    </p>

                    <p className="text-lg text-base-content/70 leading-relaxed">
                        Our state-of-the-art facilities and dedicated faculty ensure that every child
                        receives personalized attention, fostering an environment where curiosity
                        thrives and leaders are born.
                    </p>

                    <div className="pt-4">
                        <button className="bg-base-content text-base-100 px-10 py-4 font-bold uppercase tracking-widest rounded-none hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-3 group">
                            Read More
                            <ArrowRight className="size-5 group-hover:translate-x-2 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Right Section: Image */}
                <div className="flex-1 order-1 lg:order-2 w-full">
                    <div className="relative group">
                        {/* Decorative Rectangular Background Frame */}
                        <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary -z-10 group-hover:bottom-0 group-hover:right-0 transition-all duration-500"></div>

                        {/* Main Image */}
                        <img
                            src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1471&auto=format&fit=crop"
                            alt="School Building"
                            className="w-full h-[350px] md:h-[450px] object-cover rounded-none grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;