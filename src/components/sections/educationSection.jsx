const EducationSection = () => {
    const educationItems = [
        {
            degree: "Bachelor of Science in Computer Science",
            institution: "University of Technology",
            period: "2017 - 2021",
            details: "Specialized in Software Engineering paradigms and Distributed Ledger Systems."
        }
    ];

    return (
        <div id="education" className="py-16 md:py-24 bg-gray-50 text-gray-800 flex items-center justify-center p-6 selection:bg-blue-600 selection:text-white">
            <div className="max-w-4xl w-full space-y-10">

                {/* SECTION HEADER */}
                <div className="pb-6 border-b border-gray-200">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Qualifications</span>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight mt-1">Education</h2>
                </div>

                {/* CARDS LIST */}
                <div className="space-y-8">
                    {educationItems.map((edu, idx) => (
                        <div key={idx} className="space-y-2">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                <h3 className="text-xl font-bold text-gray-900">{edu.degree}</h3>
                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white border border-gray-200 text-gray-500 self-start sm:self-auto shadow-sm">
                                    {edu.period}
                                </span>
                            </div>
                            <p className="text-sm font-medium text-blue-600">{edu.institution}</p>
                            <p className="text-base text-gray-600 font-light leading-relaxed max-w-3xl">
                                {edu.details}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default EducationSection;