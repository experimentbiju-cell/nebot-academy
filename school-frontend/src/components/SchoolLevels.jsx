import React from 'react';
import { Baby, School, BookOpen, GraduationCap } from 'lucide-react';

const SchoolLevels = () => {
    const levels = [
        {
            title: "NPS Foundation School",
            grades: "Grade KG to Grade II",
            age: "3 to 8 Years",
            icon: <Baby className="size-8" />,
            desc: "Early childhood care and education (ECCE) is the holistic development of a child’s social, emotional, cognitive and physical needs in order to build a solid and broad foundation for lifelong learning. These years are a critical period for developing the foundations for thinking and well-being."
        },
        {
            title: "NPS Preparatory School",
            grades: "Grade III to Grade V",
            age: "8 to 11 Years",
            icon: <BookOpen className="size-8" />,
            desc: "Student’s intellectual, aesthetic, physical, and cultural growth is strengthened through a foundation course designed to enable them to fit into any International background. The smooth transition from childhood to adolescence is facilitated by comprehensive, value-added education."
        },
        {
            title: "NPS Middle School",
            grades: "Grade VI to Grade VIII",
            age: "11 to 14 Years",
            icon: <School className="size-8" />,
            desc: "The curriculum is strongly based on academic content while developing study skills and organizational strategies. Students work to become independent learners, increase self-esteem, and gain confidence to develop as critical thinkers and strong community members."
        },
        {
            title: "NPS Senior School",
            grades: "Grade IX to Grade XII",
            age: "14 to 18 Years",
            icon: <GraduationCap className="size-8" />,
            desc: "Maximum focus is on academic challenges as students prepare for the All India Secondary Level School Examination (CBSE). Intellectual and cultural growth is facilitated by a foundation course designed for international standards and comprehensive value-based education."
        }
    ];

    return (
        <section className="py-20 bg-base-100 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                        School <span className="text-primary">Levels</span>
                    </h2>
                    <div className="h-1.5 w-24 bg-primary mx-auto"></div>
                </div>

                {/* Levels Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {levels.map((level, index) => (
                        <div
                            key={index}
                            className="group relative bg-base-200 p-8 md:p-12 border-l-0 hover:border-l-[12px] border-primary transition-all duration-300 flex flex-col justify-between"
                        >
                            <div>
                                {/* Level Meta Data */}
                                <div className="flex justify-between items-start mb-6">
                                    <div className="text-primary">
                                        {level.icon}
                                    </div>
                                    <span className="bg-primary text-primary-content px-4 py-1 text-xs font-bold uppercase tracking-widest">
                                        Age: {level.age}
                                    </span>
                                </div>

                                {/* Content */}
                                <h3 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">
                                    {level.title}
                                </h3>
                                <p className="text-primary font-bold text-sm mb-6 tracking-wide italic">
                                    {level.grades}
                                </p>

                                <p className="text-base-content/70 leading-relaxed text-sm md:text-base">
                                    {level.desc}
                                </p>
                            </div>

                            {/* Decorative Corner (Strictly Rectangular) */}
                            <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-primary/10 border-l-[40px] border-l-transparent transition-all group-hover:border-t-primary/30"></div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default SchoolLevels;