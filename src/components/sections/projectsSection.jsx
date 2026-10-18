const ProjectsSection = () => {
    const projects = [
        {
            title: "Enterprise Analytics Dashboard",
            description: "A real-time data visualization platform processing millions of metrics daily. Designed with optimized React rendering patterns and synchronized web sockets.",
            tags: ["React", "TypeScript", "Tailwind CSS", "Chart.js"]
        },
        {
            title: "E-Commerce Orchestration Engine",
            description: "A headless commerce backend system serving microservices seamlessly. Built to sustain high traffic spikes while managing deterministic transactional pipelines.",
            tags: ["Node.js", "GraphQL", "PostgreSQL", "Docker"]
        },
        {
            title: "Enterprise Analytics Dashboard",
            description: "A real-time data visualization platform processing millions of metrics daily. Designed with optimized React rendering patterns and synchronized web sockets.",
            tags: ["React", "TypeScript", "Tailwind CSS", "Chart.js"]
        },
        {
            title: "E-Commerce Orchestration Engine",
            description: "A headless commerce backend system serving microservices seamlessly. Built to sustain high traffic spikes while managing deterministic transactional pipelines.",
            tags: ["Node.js", "GraphQL", "PostgreSQL", "Docker"]
        }
    ];

    return (
        <div id="projects" className="min-h-[calc(100vh-4rem)] py-16 md:py-24 bg-white text-gray-800 flex items-center justify-center p-6 selection:bg-blue-600 selection:text-white">
            <div className="max-w-4xl w-full space-y-10">

                {/* SECTION HEADER */}
                <div className="pb-6 border-b border-gray-200">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Portfolio</span>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight mt-1">Featured Projects</h2>
                </div>

                {/* PROJECTS GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project, idx) => (
                        <div key={idx} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col justify-between hover:shadow-sm transition-all">
                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-gray-900 tracking-tight">{project.title}</h3>
                                <p className="text-sm md:text-base text-gray-600 font-light leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            <div className="mt-6 space-y-4">
                                {/* Tech Badges */}
                                <div className="flex flex-wrap gap-1.5">
                                    {project.tags.map((tag, tIdx) => (
                                        <span key={tIdx} className="text-xs font-medium text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded-md">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                {/* Action Link */}
                                <a href="#code" className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 gap-1 pt-1">
                                    Explore Repository &rarr;
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default ProjectsSection;