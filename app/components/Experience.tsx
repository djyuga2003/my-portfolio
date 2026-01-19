"use client";

import { FaBriefcase, FaLaptopCode, FaVrCardboard } from "react-icons/fa6";

const experiences = [
    {
        id: 1,
        role: "Software Engineer II",
        company: "Grange Insurance",
        period: "2025 - Present",
        description: "Driving full-stack development and modernizing core insurance systems.",
        icon: FaBriefcase,
    },
    {
        id: 2,
        role: "Associate Software Engineer",
        company: "Dexian Technologies",
        period: "2024 - 2025",
        description: "Contributed to enterprise software solutions and scalable architecture.",
        icon: FaLaptopCode,
    },
    {
        id: 3,
        role: "Software Engineer Intern",
        company: "Dexian Technologies",
        period: "2024",
        description: "Assisted in backend API development and frontend integration testing.",
        icon: FaLaptopCode,
    },
    {
        id: 4,
        role: "Metaverse Developer Trainee",
        company: "Wisework",
        period: "2023",
        description: "Explored 3D environments and immersive web technologies.",
        icon: FaVrCardboard,
    }
];

export default function Experience() {
    return (
        <div className="w-full max-w-5xl mx-auto p-4 md:p-6 mb-20">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-12 text-center">
                Career Roadmap
            </h1>

            <div className="relative">
                {/* Vertical connecting line */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 via-cyan-400 to-transparent md:-translate-x-1/2" />

                <div className="flex flex-col gap-12">
                    {experiences.map((exp, index) => (
                        <div
                            key={exp.id}
                            className={`relative flex items-center md:items-start md:justify-between ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }`}
                        >
                            {/* Empty space for the other side (desktop only) */}
                            <div className="hidden md:block w-5/12" />

                            {/* Timeline Node (Icon) */}
                            <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-black border-2 border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.4)] z-10 box-content">
                                <exp.icon className="w-5 h-5 text-emerald-400" />
                            </div>

                            {/* Experience Card */}
                            <div className="ml-20 md:ml-0 w-full md:w-5/12">
                                <div className="group relative bg-zinc-900/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl transition-all duration-300 hover:border-emerald-400/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] md:hover:-translate-y-1">
                                    {/* Decoration gradient inside card */}
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-t-2xl opacity-50 group-hover:opacity-100 transition-opacity" />

                                    <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wide text-emerald-300 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                                        {exp.period}
                                    </span>
                                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                                        {exp.role}
                                    </h3>
                                    <p className="text-lg text-zinc-400 mb-2">
                                        {exp.company}
                                    </p>
                                    <p className="text-sm text-zinc-500 leading-relaxed">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}