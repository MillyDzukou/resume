const ExperienceSection = () => {
    const experiences = [
        {
            role: "Senior Software Engineer",
            company: "Tech Solutions Inc.",
            period: "2024 - Present",
            description: "Led the development of a high-performance Next.js application, improving Core Web Vitals by 35%. Mentored junior developers and established clean coding practices and architectural guidelines."
        },
        {
            role: "Full Stack Developer",
            company: "Digital Dynamics",
            period: "2021 - 2024",
            description: "Designed and implemented robust RESTful APIs using Node.js and scalable state management lifecycles in React. Managed production deployments through modern AWS environments."
        }
    ];

    return (
        <div id="experience" className="min-h-[calc(100vh-4rem)] py-16 md:py-24 bg-gray-50 text-gray-800 flex items-center justify-center p-6 selection:bg-blue-600 selection:text-white">
            <div className="max-w-4xl w-full space-y-10">

                {/* SECTION HEADER */}
                <div className="pb-6 border-b border-gray-200">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Journey</span>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight mt-1">Professional Experience</h2>
                </div>

                {/* TIMELINE LIST */}
                <div className=" space-y-10 relative before:absolute before:inset-y-0 before:left-3 before:w-0.5 before:bg-gray-200">
                    {experiences.map((exp, idx) => (
                        <div key={idx} className="relative pl-8 space-y-2 group">
                            {/* Timeline marker node */}
                            <span className="absolute left-1.5 top-2 w-3 h-3 rounded-full bg-white border-2 border-blue-600 group-hover:bg-blue-600 transition-colors" />

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white border border-gray-200 text-gray-500 self-start sm:self-auto shadow-sm">
                                    {exp.period}
                                </span>
                            </div>
                            <p className="text-sm font-medium text-blue-600">{exp.company}</p>
                            <p className="text-base text-gray-600 font-light leading-relaxed max-w-3xl pt-1">
                                {exp.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
export default ExperienceSection;