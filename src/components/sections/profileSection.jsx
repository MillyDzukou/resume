const ProfileSection = ({ profileData }) => {
    return (
        // Fits nicely under the sticky header without overtaking the entire long viewport
        <div id="profile" className="py-16 md:py-24 bg-gray-50 text-gray-800 flex items-center justify-center p-6 selection:bg-blue-600 selection:text-white">

            {/* Centered layout with a more controlled maximum width */}
            <div className="max-w-4xl w-full space-y-8 md:space-y-10">

                {/* HEADER SECTION: Name & Availability Status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Introduction</span>
                        <h2 className="text-xl font-bold text-gray-900 tracking-tight mt-1">Milly Dzukou</h2>
                    </div>
                    <div className="inline-flex items-center self-start sm:self-auto gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-600 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                        Available for New Opportunities
                    </div>
                </div>

                {/* HERO TITLE: Focused solely on high-level impact and expertise */}
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-[1.15]">
                    Building <span className="text-blue-600">scalable</span> web systems, optimizing performance, and engineering robust <span className="underline decoration-blue-600/40 decoration-wavy decoration-2 underline-offset-8">architectures</span>.
                </h1>

                {/* CORE SUMMARY: Concise multi-paragraph profile overview */}
                <div className="space-y-4 text-base md:text-lg text-gray-600 font-light leading-relaxed max-w-3xl">
                    <p>
                        I am a software engineer focused on designing fluid digital ecosystems. I partner with technical teams to abstract complex system requirements into pristine, sustainable, and highly optimized web interfaces.
                    </p>
                    <p className="text-sm md:text-base text-gray-500 font-normal">
                        My engineering philosophy blends reliable algorithms with interface elegance to deliver maintainable codebases that are thoroughly documented and scale seamlessly.
                    </p>
                </div>

                {/* FOOTER ACTIONS: Navigates straight to your next sequential layout blocks */}
                <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-gray-200">
                    <a
                        href="#experience"
                        className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors shadow-sm text-center"
                    >
                        View Professional Experience
                    </a>
                    <a
                        href="#projects"
                        className="bg-white hover:bg-gray-100 text-gray-600 text-sm font-semibold px-5 py-3 border border-gray-200 rounded-xl transition-colors shadow-sm text-center"
                    >
                        Explore My Projects
                    </a>
                </div>

            </div>
        </div>
    );
}

export default ProfileSection;