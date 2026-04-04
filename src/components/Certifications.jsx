import React, { useRef, useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaAward } from 'react-icons/fa';

// Import images
import bitmdm from '../assets/BITMDM.jpg';
import ccna from '../assets/CCNA.jpg';
import cybersecurity from '../assets/Cyber security.jpg';
import deeplearning from '../assets/Deep Learning.jpg';
import nsiks from '../assets/NSIKS.jpg';
import placement from '../assets/placement cell.jpg';

const certificates = [
  { id: 1, img: bitmdm, title: "BITMDM Certification" },
  { id: 2, img: ccna, title: "CCNA Certification" },
  { id: 3, img: cybersecurity, title: "Cyber Security Certification" },
  { id: 4, img: deeplearning, title: "Deep Learning Certification" },
  { id: 5, img: nsiks, title: "National Seminal on Information and Knowledge System" },
  { id: 6, img: placement, title: "Pre-Placement Training Certification" },
];

const Certifications = () => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll logic
  useEffect(() => {
    let interval;
    if (!isPaused) {
      interval = setInterval(() => {
        if (scrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          // If we reached the end, scroll back to start
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
          }
        }
      }, 3000); // Change slide every 3 seconds
    }
    return () => clearInterval(interval);
  }, [isPaused]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="certifications" className="py-24 bg-white dark:bg-slate-900 px-6 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header section with styling consistent with App.jsx */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white transition-all duration-1000 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500">Certifications</span>
            </h2>
          </div>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-light">
            Recognitions and professional achievements that validate my technical expertise and commitment to continuous learning.
          </p>
        </div>

        {/* Slider Container */}
        <div
          className="relative group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Controls */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-1 md:left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-teal-600 dark:text-teal-400 hover:bg-teal-500 hover:text-white transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 md:-translate-x-4 md:group-hover:translate-x-2"
          >
            <FaChevronLeft className="text-lg md:text-xl" />
          </button>

          <button
            onClick={() => scroll('right')}
            className="absolute right-1 md:right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-teal-600 dark:text-teal-400 hover:bg-teal-500 hover:text-white transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 md:translate-x-4 md:group-hover:-translate-x-2"
          >
            <FaChevronRight className="text-lg md:text-xl" />
          </button>

          {/* Certificates Scroller */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto pb-10 scrollbar-hide snap-x snap-mandatory px-4"
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="flex-shrink-0 w-80 md:w-96 snap-center"
              >
                <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group/card">
                  {/* Image Container */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={cert.img}
                      alt={cert.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <span className="text-white text-sm font-semibold flex items-center gap-2">
                        <FaAward className="text-teal-400" /> Professional Certification
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 transition-colors duration-300 group-hover/card:text-teal-500">
                      {cert.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile indicator */}
          <div className="flex justify-center gap-2 mt-4 md:hidden">
            {certificates.map((_, idx) => (
              <div key={idx} className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
