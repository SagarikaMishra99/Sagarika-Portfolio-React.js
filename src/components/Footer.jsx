import React from 'react';
import { FaFemale, FaGithub, FaLinkedin, FaBriefcase, FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 dark:bg-slate-950 text-slate-300 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand Section */}
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-gradient-to-tr from-teal-500 to-cyan-400 text-white rounded-lg shadow-md shadow-teal-500/20 dark:shadow-teal-900/50 transition-colors duration-300">
              <FaFemale className="text-3xl" />
            </div>
            <span className="text-3xl font-black tracking-widest text-white transition-colors duration-300">Sagarika</span>
          </div>
          <p className="text-slate-400 leading-relaxed font-light transition-colors duration-300">
            Delivering high-quality web solutions.<br />
            Experienced in handling client requirements.<br />
            Passionate about clean and efficient code.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-xl font-bold mb-6 tracking-wide transition-colors duration-300">Quick Links</h3>
          <ul className="space-y-3 font-light">
            <li><a href="#home" className="hover:text-teal-400 hover:ml-2 transition-all duration-300 flex items-center before:content-['›'] before:mr-2 before:text-teal-500 text-slate-300 focus:outline-none focus:text-teal-400">Home</a></li>
            <li><a href="#about" className="hover:text-teal-400 hover:ml-2 transition-all duration-300 flex items-center before:content-['›'] before:mr-2 before:text-teal-500 text-slate-300 focus:outline-none focus:text-teal-400">About</a></li>
            <li><a href="#experience" className="hover:text-teal-400 hover:ml-2 transition-all duration-300 flex items-center before:content-['›'] before:mr-2 before:text-teal-500 text-slate-300 focus:outline-none focus:text-teal-400">Experience</a></li>
            <li><a href="#skills" className="hover:text-teal-400 hover:ml-2 transition-all duration-300 flex items-center before:content-['›'] before:mr-2 before:text-teal-500 text-slate-300 focus:outline-none focus:text-teal-400">Skills</a></li>
            <li><a href="#contact" className="hover:text-teal-400 hover:ml-2 transition-all duration-300 flex items-center before:content-['›'] before:mr-2 before:text-teal-500 text-slate-300 focus:outline-none focus:text-teal-400">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white text-xl font-bold mb-6 tracking-wide transition-colors duration-300">Connect</h3>
          <ul className="space-y-5 font-light">
            <li className="flex items-center space-x-4 group">
              <div className="w-10 h-10 rounded-full bg-slate-800 dark:bg-slate-900 flex items-center justify-center group-hover:bg-teal-500 dark:group-hover:bg-teal-500 transition-colors duration-300">
                <FaEnvelope className="text-teal-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <span className="hover:text-teal-400 transition-colors cursor-pointer text-slate-300">sagarikamishra413@gmail.com</span>
            </li>
            <li className="flex items-center space-x-4 group">
              <div className="w-10 h-10 rounded-full bg-slate-800 dark:bg-slate-900 flex items-center justify-center group-hover:bg-teal-500 dark:group-hover:bg-teal-500 transition-colors duration-300">
                <FaPhone className="text-teal-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <span className="hover:text-teal-400 transition-colors cursor-pointer text-slate-300">+91 8984706836</span>
            </li>
            <li className="flex items-center space-x-4 mt-8">
              <a href="https://github.com/SagarikaMishra99" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 dark:bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-teal-500 dark:hover:bg-teal-500 hover:text-white dark:hover:text-white transition-all duration-300 transform hover:-translate-y-1" title="GitHub">
                <FaGithub className="text-xl" />
              </a>
              <a href="https://www.linkedin.com/in/sagarikaa" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 dark:bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-500 dark:hover:bg-blue-500 hover:text-white dark:hover:text-white transition-all duration-300 transform hover:-translate-y-1" title="LinkedIn">
                <FaLinkedin className="text-xl" />
              </a>
              <a href="mailto:sagarikamishra413@gmail.com" className="w-10 h-10 rounded-full bg-slate-800 dark:bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-cyan-500 dark:hover:bg-cyan-500 hover:text-white dark:hover:text-white transition-all duration-300 transform hover:-translate-y-1" title="Email Me">
                <FaBriefcase className="text-xl" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 border-t border-slate-800 dark:border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500 font-light tracking-wide transition-colors duration-300">
        &copy; {new Date().getFullYear()} Sagarika Portfolio. Built with <span className="text-teal-500">♥</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
