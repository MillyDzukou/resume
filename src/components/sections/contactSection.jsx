const ContactSection = () => {
    return (
        <div id="contact" className="min-h-[calc(100vh-4rem)] py-16 md:py-24 bg-white text-gray-800 flex items-center justify-center p-6 selection:bg-blue-600 selection:text-white">
            <div className="max-w-4xl w-full space-y-8 md:space-y-10 text-center sm:text-left">

                {/* SECTION HEADER */}
                <div className="pb-6 border-b border-gray-200">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Get in Touch</span>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight mt-1">Let's Connect</h2>
                </div>

                {/* HERO TITLE DISPATCH */}
                <div className="space-y-4 max-w-2xl">
                    <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed">
                        Have an interesting project, system challenge, or role open? I’d love to hear about it.
                    </p>
                    <p className="text-sm md:text-base text-gray-400">
                        Typically responding within 24 business hours. Let's engineer something great together.
                    </p>
                </div>

                {/* ACTION HOOKS */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-4">
                    <a
                        href="mailto:dzukoumilly@gmail.com"
                        className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-sm inline-block"
                    >
                        Send Direct Email
                    </a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white hover:bg-gray-100 text-gray-600 text-sm font-semibold px-6 py-3.5 border border-gray-200 rounded-xl transition-colors shadow-sm inline-block"
                    >
                        Review GitHub profile
                    </a>
                </div>

            </div>
        </div>
    );

}
export default ContactSection;