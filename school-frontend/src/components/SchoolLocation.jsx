import React from 'react';
import { MapPin, Navigation, Phone, Mail, Clock, ExternalLink } from 'lucide-react';

const SchoolLocation = () => {
    // Use your school's actual coordinates or address name here
    const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3572.262577611681!2d89.9833!3d26.4500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDI3JzAwLjAiTiA4OcKwNTknMDAuMCJF!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin";

    return (
        <section className="w-full bg-base-100 border-y border-base-content/5">
            <div className="flex flex-col lg:flex-row min-h-[450px]">

                {/* LEFT PANEL: Contact & Details (Condensed) */}
                <div className="lg:w-2/5 p-8 md:p-16 bg-[#0f172a] text-white flex flex-col justify-center">
                    <div className="space-y-8">
                        <div className="inline-block bg-blue-600 px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em]">
                            Connect With Us
                        </div>

                        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none">
                            Visit Our <br />
                            <span className="text-blue-500">Campus</span>
                        </h2>

                        <div className="grid gap-6 pt-4">
                            <div className="flex gap-4 items-start group">
                                <MapPin className="text-blue-500 size-5 shrink-0" />
                                <p className="text-sm font-medium leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                                    NH-31, Near Gossaigaon Market,<br />
                                    Kokrajhar, BTR, Assam - 783360
                                </p>
                            </div>

                            <div className="flex gap-4 items-center group">
                                <Phone className="text-blue-500 size-5 shrink-0" />
                                <p className="text-sm font-bold tracking-widest opacity-80 group-hover:opacity-100">+91 3667 22XXXX</p>
                            </div>

                            <div className="flex gap-4 items-center group">
                                <Clock className="text-blue-500 size-5 shrink-0" />
                                <p className="text-sm font-medium opacity-80 group-hover:opacity-100">Mon - Sat: 08:00 AM - 03:00 PM</p>
                            </div>
                        </div>

                        <div className="pt-8">
                            <button
                                onClick={() => window.open('https://maps.google.com')}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-none font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all"
                            >
                                <Navigation size={16} /> Open in Google Maps
                            </button>
                        </div>
                    </div>
                </div>

                {/* RIGHT PANEL: The Map (Full height of the container) */}
                <div className="lg:w-3/5 h-[350px] lg:h-auto bg-base-200 relative">
                    <iframe
                        title="School Location Map"
                        src={mapEmbedUrl}
                        className="absolute inset-0 w-full h-full grayscale-[0.3] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>

                    {/* Subtle overlay for the map */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 border-l-4 border-blue-600 pointer-events-none">
                        <p className="text-[10px] font-black uppercase text-slate-900 flex items-center gap-2">
                            <ExternalLink size={12} /> Interactive View
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SchoolLocation;