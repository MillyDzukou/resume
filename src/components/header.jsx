const Header = () =>{
    return (
        <header className="flex items-center justify-between p-4 bg-gray-800 text-white">
            <h1>Milly Dzukou</h1>
            <nav className="flex items-center justify-between p-6 bg-white shadow-md">
                <ul>
                    <li><a href="#profile">Profile</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#education">Education</a></li>
                    <li><a href="#experience">Experience</a></li>
                </ul>
            </nav>
        </header>)
}

export default Header;