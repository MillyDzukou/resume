const Header = () => {
    return (
        <header className=" bg-gray-800 sticky top-0 z-50 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <h1 className="text-xl font-bold text-blue-500 tracking-tight"><a href="#profile">MILLY DZUKOU</a></h1>
                    </div>
                    <nav className="flex items-center justify-between p-6">
                        <ul className="flex justify-between items-center space-x-9 p-6">
                            <li className="hover:text-blue-600 font-medium transition-colors"><a href="#education">Education</a></li>
                            <li className="hover:text-blue-600 font-medium transition-colors"><a href="#skills">Skills</a></li>
                            <li className="hover:text-blue-600 font-medium transition-colors"><a href="#projects">Projects</a></li>
                            <li className="hover:text-blue-600 font-medium transition-colors"><a href="#experience">Experience</a></li>
                            <li className="hover:text-blue-600 font-medium transition-colors"><a href="#contact">Contacts</a></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>)
}

export default Header;