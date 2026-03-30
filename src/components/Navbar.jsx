import React, { useState, useEffect } from 'react';
import {
  FaFemale,
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaBriefcase,
  FaSun,
  FaMoon,
  FaBars,
  FaTimes
} from 'react-icons/fa';

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setIsDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    }
  };

  return (
    <header className="w-full shadow-sm bg-white/90 dark:bg-slate-900/90 backdrop-blur-md top-0 z-50 sticky border-b border-teal-50/50 dark:border-slate-800 transition-colors duration-300">

      {/* Secondary Navbar */}
      <nav className="flex items-center justify-between px-4 sm:px-6 py-2 max-w-7xl mx-auto bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-slate-800 dark:to-slate-900 text-xs sm:text-sm font-medium">

        {/* Left */}
        <div className="flex items-center space-x-4 sm:space-x-6 text-slate-600 dark:text-slate-300">
          <a href="mailto:sagarikamishra413@gmail.com" className="flex items-center space-x-2 hover:text-teal-600 group">
            <FaEnvelope className="text-teal-500 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">sagarikamishra413@gmail.com</span>
          </a>

          <a href="tel:+918984706836" className="flex items-center space-x-2 hover:text-teal-600 group">
            <FaPhone className="text-teal-500 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">+91 8984706836</span>
          </a>
        </div>

        {/* Right */}
        <div className="flex items-center space-x-2">
          <a href="https://github.com/SagarikaMishra99" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-slate-700 rounded-full hover:bg-teal-500 hover:text-white">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/sagarikaa" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-slate-700 rounded-full hover:bg-teal-500 hover:text-white">
            <FaLinkedin />
          </a>
          <a href="mailto:sagarikamishra413@gmail.com" className="p-2 bg-white dark:bg-slate-700 rounded-full hover:bg-cyan-500 hover:text-white">
            <FaBriefcase />
          </a>
        </div>
      </nav>

      {/* Main Navbar */}
      <nav className="flex items-center justify-between px-4 sm:px-6 py-4 max-w-7xl mx-auto">

        {/* Logo */}
        <div className="flex items-center space-x-3 text-teal-600 dark:text-teal-400">
          <div className="p-2 bg-gradient-to-tr from-teal-500 to-cyan-400 text-white rounded-lg">
            <FaFemale className="text-2xl sm:text-3xl" />
          </div>
          <span className="text-xl sm:text-2xl md:text-3xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400">
            Sagarika
          </span>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-8 text-slate-600 dark:text-slate-300 font-semibold">
            <li><a href="#home" className="hover:text-teal-600">Home</a></li>
            <li><a href="#about" className="hover:text-teal-600">About</a></li>
            <li><a href="#experience" className="hover:text-teal-600">Experience</a></li>
            <li><a href="#skills" className="hover:text-teal-600">Skills</a></li>
            <li><a href="#contact" className="hover:text-teal-600">Contact</a></li>
          </ul>

          {/* Dark Mode */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-teal-600 dark:text-cyan-400"
          >
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden text-2xl text-teal-600 dark:text-teal-400"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <ul className="flex flex-col px-6 pb-5 space-y-4 text-slate-600 dark:text-slate-300 font-semibold bg-white dark:bg-slate-900">
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a></li>
          <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
      </div>

    </header>
  );
};

export default Navbar;