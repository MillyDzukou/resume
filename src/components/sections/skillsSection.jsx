const SkillsSection = () => {
    // Grouped skills for logical readability
    const skillGroups = [
        {
            category: "Frontend Engineering",
            items: ["React / Next.js", "TypeScript", "Tailwind CSS", "State Management (Redux/Zustand)", "Core Web Vitals"]
        },
        {
            category: "Backend & Systems",
            items: ["Node.js", "RESTful APIs", "GraphQL", "PostgreSQL / MongoDB", "System Architecture"]
        },
        {
            category: "DevOps & Tools",
            items: ["Git & GitHub", "Docker", "CI/CD Pipelines", "AWS / Vercel", "Agile Methodologies"]
        }
    ];

    return (
        <div id="skills" className="min-h-[calc(100vh-4rem)] py-16 md:py-24 bg-white text-gray-800 flex items-center justify-center p-6 selection:bg-blue-600 selection:text-white">
            <div className="max-w-4xl w-full space-y-8 md:space-y-12">

                {/* SECTION HEADER */}
                <div className="pb-6 border-b border-gray-200">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Expertise</span>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight mt-1">Core Skills</h2>
                </div>

                {/* SKILLS GRID */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillGroups.map((group, idx) => (
                        <div key={idx} className="space-y-4">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider text-blue-600">
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((skill, sIdx) => (
                                    <span
                                        key={sIdx}
                                        className="inline-flex items-center px-3 py-1.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium text-gray-700 shadow-sm"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default SkillsSection;