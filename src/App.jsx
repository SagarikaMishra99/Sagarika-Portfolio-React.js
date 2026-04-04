import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Certifications from './components/Certifications';
import { FaDownload, FaArrowRight, FaLaptopCode, FaDatabase, FaRobot, FaNetworkWired, FaGithub, FaFolderOpen, FaVirus, FaMagic, FaUserCircle, FaShoppingBag, FaArrowUp, FaLinkedinIn } from 'react-icons/fa';

const AnimatedCounter = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let startTimestamp = null;
          const duration = 2000;

          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease out quart
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeProgress * end));

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(end); // ensure it hits the target precisely
            }
          };
          window.requestAnimationFrame(step);
        } else {
          setCount(0); // Reset count when element leaves view
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [end]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const ScrollReveal = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform w-full flex justify-center ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-24 scale-90"
        }`}
    >
      {children}
    </div>
  );
};

const AnimatedHeading = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="inline-block mb-4">
      <h2
        className={`text-3xl md:text-5xl font-bold text-slate-800 dark:text-white transition-all duration-1000 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] transform ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
      >
        {children}
      </h2>
    </div>
  );
};

const LiveBlob = ({ heroRef, aboutRef }) => {
  const blobDomRef = useRef(null);
  const textHeroRef = useRef(null);
  const textAboutRef = useRef(null);

  useEffect(() => {
    let animationFrameId;
    const tick = () => {
      if (blobDomRef.current && heroRef.current && aboutRef.current) {
        const heroRect = heroRef.current.getBoundingClientRect();

        if (heroRect.width === 0) {
          blobDomRef.current.style.opacity = '0';
        } else {
          blobDomRef.current.style.opacity = '1';
          const aboutRect = aboutRef.current.getBoundingClientRect();

          const scrollY = window.scrollY;
          const startScroll = 50;

          const aboutAbsY = aboutRect.top + scrollY;
          const targetCompleteScroll = aboutAbsY - window.innerHeight / 2 - 100;

          let progress = 0;
          if (targetCompleteScroll > startScroll) {
            progress = (scrollY - startScroll) / (targetCompleteScroll - startScroll);
          }
          progress = Math.max(0, Math.min(1, progress));

          const ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;

          const currentX = heroRect.left + (aboutRect.left - heroRect.left) * ease;
          const currentY = heroRect.top + (aboutRect.top - heroRect.top) * ease;
          const currentW = heroRect.width + (aboutRect.width - heroRect.width) * ease;
          const currentH = heroRect.height + (aboutRect.height - heroRect.height) * ease;

          blobDomRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
          blobDomRef.current.style.width = `${currentW}px`;
          blobDomRef.current.style.height = `${currentH}px`;

          if (textHeroRef.current && textAboutRef.current) {
            textHeroRef.current.style.opacity = 1 - ease;
            textAboutRef.current.style.opacity = ease;
          }
        }
      }
      animationFrameId = window.requestAnimationFrame(tick);
    };
    tick();
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [heroRef, aboutRef]);

  return (
    <div
      ref={blobDomRef}
      className="fixed top-0 left-0 pointer-events-none z-20 opacity-0 will-change-transform hidden md:block"
      style={{ transformOrigin: 'top left' }}
    >
      <div className="relative w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-cyan-300 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] shadow-2xl shadow-teal-500/20 dark:shadow-teal-900/40 animate-[spin_8s_linear_infinite]"></div>
        <div className="absolute inset-2 bg-slate-50 dark:bg-slate-900 rounded-full flex flex-col items-center justify-center overflow-hidden border-4 border-white dark:border-slate-800 shadow-inner transition-colors duration-300">
          <div className="text-center w-full h-full flex flex-col justify-center items-center relative">
            <span className="text-8xl md:text-9xl font-black text-teal-50 dark:text-slate-800 block leading-none transition-colors duration-300">S</span>

            <div className="absolute top-[65%] w-full flex justify-center items-center">
              <span ref={textHeroRef} className="absolute text-sm font-bold text-teal-600 dark:text-teal-400 tracking-[0.3em] transition-opacity duration-75">PORTFOLIO</span>
              <span ref={textAboutRef} className="absolute text-sm font-bold text-teal-600 dark:text-teal-400 tracking-[0.3em] transition-opacity duration-75" style={{ opacity: 0 }}>ABOUT ME</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TypewriterMarkdown = ({ text, speed = 8 }) => {
  const [chars, setChars] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setChars(0); // Reset chars so it types again next time it becomes visible
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const timer = setInterval(() => {
        setChars(prev => {
          if (prev >= text.length) {
            clearInterval(timer);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
      return () => clearInterval(timer);
    }
  }, [isVisible, text, speed]);

  const renderText = () => {
    const currentText = text.substring(0, chars);
    const parts = currentText.split('**');
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={index} className="text-teal-600 dark:text-teal-400 font-bold drop-shadow-sm">{part}</strong>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div ref={ref} className="text-slate-600 dark:text-slate-400 leading-relaxed font-light min-h-[140px] md:min-h-[120px]">
      {renderText()}
      {isVisible && chars < text.length && <span className="animate-pulse border-r-2 border-teal-500 ml-1"></span>}
    </div>
  );
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      {/* Scroll to Top Arrow */}
      <button
        onClick={scrollToTop}
        className={`w-12 h-12 rounded-full bg-teal-500 text-white flex items-center justify-center shadow-lg hover:bg-teal-600 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"}`}
      >
        <FaArrowUp className="text-xl" />
      </button>
    </div>
  );
};

const FloatingSocials = () => {
  return (
    <div className="fixed right-8 bottom-24 z-50">
      <a
        href="https://www.linkedin.com/in/sagarikaa"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#0077b5] text-white flex items-center justify-center shadow-[0_0_15px_rgba(0,119,181,0.5)] hover:scale-110 transition-all duration-300 transform hover:-translate-y-1 animate-pulse"
        title="Connect on LinkedIn"
      >
        <FaLinkedinIn className="text-xl" />
      </a>
    </div>
  );
};

function App() {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    // TODO: Replace with your actual Web3Forms access key
    formData.append("access_key", "e22f6145-0429-4fb1-93df-d9fe221ff90b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message Sent Successfully!");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 selection:bg-teal-200 selection:text-teal-900 dark:selection:bg-teal-700 dark:selection:text-teal-100 transition-colors duration-300">
      <LiveBlob heroRef={heroRef} aboutRef={aboutRef} />
      <Navbar />

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-12 pb-20 md:pt-18 md:pb-32 overflow-hidden px-6 transition-colors duration-300">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 -z-10 transition-colors duration-300"></div>

          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left z-10">
              <span className="text-xl text-teal-600 dark:text-teal-400 font-semibold tracking-wide mb-4 block uppercase tracking-widest">👋 Welcome to my world</span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 dark:text-white mb-6 drop-shadow-sm leading-tight transition-colors duration-300">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500">Sagarika</span>
              </h1>
              <h2 className="text-2xl md:text-4xl font-bold text-slate-600 dark:text-slate-300 mb-6 tracking-wide transition-colors duration-300">
                Software Engineer
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed font-light transition-colors duration-300">
                Full Stack Developer with 1 year of experience crafting modern web applications.
                Skilled in React.js, Angular, and Python, I build responsive, scalable, and user-focused solutions.
                I have hands-on experience working with clients, understanding their requirements, and delivering projects that align with their goals.
                Passionate about clean code, performance optimization, and creating impactful digital experiences.

              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-5">
                <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg shadow-teal-500/30 dark:shadow-teal-900/50 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2">
                  Contact Me <FaArrowRight />
                </a>
                <a href="/Sagarika Mishra.pdf" download="Sagarika_Mishra_Resume.pdf" className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-full font-semibold hover:border-teal-500 dark:hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 hover:shadow-md transition-all duration-300 flex items-center gap-2">
                  Download CV <FaDownload />
                </a>
              </div>
            </div>

            <div className="flex-1 relative hidden md:block z-10 w-full">
              <div ref={heroRef} className="relative w-80 h-80 md:w-[400px] md:h-[400px] mx-auto opacity-0 pointer-events-none"></div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900 px-6 relative transition-colors duration-300 overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-teal-200/40 dark:bg-teal-900/40 rounded-full blur-[100px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-cyan-200/40 dark:bg-cyan-900/40 rounded-full blur-[100px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>

          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <AnimatedHeading>
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500">Me</span>
              </AnimatedHeading>
            </div>

            <div className="w-full bg-white/70 dark:bg-slate-800/70 backdrop-blur-2xl rounded-[2.5rem] p-8 md:p-14 border border-white/60 dark:border-slate-700/50 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]">
              <div className="flex flex-col lg:flex-row gap-16 items-center">
                {/* Visual Block (Left) */}
                <div className="w-full lg:w-5/12 flex justify-center items-center">
                  <ScrollReveal>
                    {/* Mobile fallback Real Blob */}
                    <div className="md:hidden relative w-72 h-72 mx-auto hover:scale-105 transition-transform duration-700">
                      <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-cyan-300 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] shadow-2xl shadow-teal-500/20 dark:shadow-teal-900/40 animate-[spin_8s_linear_infinite]"></div>
                      <div className="absolute inset-2 bg-slate-50 dark:bg-slate-900 rounded-full flex flex-col items-center justify-center overflow-hidden border-4 border-white dark:border-slate-800 shadow-inner transition-colors duration-300">
                        <div className="text-center w-full h-full flex flex-col justify-center items-center">
                          <span className="text-8xl md:text-9xl font-black text-teal-50 dark:text-slate-800 block leading-none transition-colors duration-300">S</span>
                          <span className="absolute top-[65%] text-sm font-bold text-teal-600 dark:text-teal-400 tracking-[0.3em] block transition-colors duration-300">ABOUT ME</span>
                        </div>
                      </div>
                    </div>
                    {/* Desktop Traveling Placeholder */}
                    <div ref={aboutRef} className="hidden md:block relative w-[320px] h-[320px] mx-auto opacity-0 pointer-events-none"></div>
                  </ScrollReveal>
                </div>

                {/* Text Block (Right) */}
                <div className="w-full lg:w-7/12 flex flex-col justify-center">
                  <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light transition-colors duration-300 mb-12">
                    <p className="first-letter:text-6xl first-letter:font-black first-letter:text-transparent first-letter:bg-clip-text first-letter:bg-gradient-to-r first-letter:from-teal-500 first-letter:to-cyan-500 first-letter:mr-3 first-letter:float-left first-letter:leading-none mb-4">
                      I am a versatile <strong className="text-slate-800 dark:text-white font-bold">Software Developer</strong> and <strong className="text-slate-800 dark:text-white font-bold">Prompt Engineer</strong> with a relentless drive for innovation. My technical journey spans across multiple disciplines, allowing me to architect everything from visually stunning, highly interactive front-end experiences using <strong className="text-slate-800 dark:text-white font-bold">React.js, Angular, HTML, CSS, and JavaScript</strong>, to robust, data-driven back-ends with <strong className="text-slate-800 dark:text-white font-bold">Python and MySQL</strong>.
                    </p>
                    <p>
                      What sets me apart is my ability to bridge traditional web ecosystems with tomorrow's technologies. I actively leverage <strong className="text-slate-800 dark:text-white font-bold">Generative AI</strong> and <strong className="text-slate-800 dark:text-white font-bold">Blockchain</strong> to build forward-thinking, next-generation applications. Coupled with my expertise in <strong className="text-slate-800 dark:text-white font-bold">WordPress</strong>, a solid foundation in networking (<strong className="text-slate-800 dark:text-white font-bold">CCNA</strong>), and a rigorous approach to <strong className="text-slate-800 dark:text-white font-bold">Software Testing</strong>, I bring a holistic, problem-solving mindset to the table. I am passionate about tackling complex challenges and am exceptionally positioned to bring immediate, cross-functional value to any modern engineering team.
                    </p>
                  </div>

                  {/* Interactive Stats Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-10 border-t border-slate-200 dark:border-slate-700">
                    <div className="group cursor-default">
                      <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500 mb-1 group-hover:scale-110 transition-transform origin-left">
                        <AnimatedCounter end={1} suffix="+" />
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors duration-300">Years Exp.</p>
                    </div>
                    <div className="group cursor-default">
                      <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500 mb-1 group-hover:scale-110 transition-transform origin-left">
                        <AnimatedCounter end={10} suffix="+" />
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors duration-300">Projects</p>
                    </div>
                    <div className="group cursor-default">
                      <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500 mb-1 group-hover:scale-110 transition-transform origin-left">
                        <AnimatedCounter end={100} suffix="%" />
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors duration-300">Dedication</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-800/50 px-6 transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <AnimatedHeading>
                My Skills
              </AnimatedHeading>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 block-skills">
              {[
                {
                  icon: <FaLaptopCode />,
                  title: 'Frontend',
                  tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Angular']
                },
                {
                  icon: <FaDatabase />,
                  title: 'Backend & CMS',
                  tags: ['Python', 'MySQL', 'WordPress']
                },
                {
                  icon: <FaRobot />,
                  title: 'Web3 & AI',
                  tags: ['Prompt Engineering', 'Blockchain'],
                  focus: 'Generative AI'
                },
                {
                  icon: <FaNetworkWired />,
                  title: 'Network & QA',
                  tags: ['CCNA', 'Software Testing']
                },
              ].map((skill, index) => (
                <div key={index} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 hover:shadow-teal-100 dark:hover:shadow-teal-900/50 transition-all duration-300 border border-slate-100 dark:border-slate-700 group flex flex-col h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 text-teal-600 dark:text-cyan-400 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:from-teal-500 group-hover:to-cyan-500 group-hover:text-white transition-all duration-300 shadow-sm shrink-0">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-5 transition-colors duration-300">{skill.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-auto mb-2">
                    {skill.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 text-[0.65rem] sm:text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-600 transition-colors duration-300 uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {skill.focus && (
                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700">
                      <p className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse shadow-[0_0_8px_rgba(20,184,166,0.8)]"></span>
                        Focus: {skill.focus}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 bg-white dark:bg-slate-900 px-6 transition-colors duration-300">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <AnimatedHeading>
                Experience
              </AnimatedHeading>
            </div>

            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-transparent before:via-teal-100 dark:before:via-teal-900 before:to-transparent">
              {/* Timeline Item 1 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white dark:border-slate-900 bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-500/30 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors duration-300">
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:shadow-teal-100 dark:hover:shadow-teal-900/50 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 mb-2">
                    <div className="font-bold text-xl text-slate-800 dark:text-slate-100 transition-colors duration-300">Software Developer cum Trainer</div>
                    <time className="font-mono text-xs font-bold px-3 py-1 bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-full border border-teal-100 dark:border-teal-800 uppercase tracking-widest transition-colors duration-300">Mar 2026 - Present</time>
                  </div>
                  <div className="text-cyan-600 dark:text-cyan-400 text-sm font-semibold mb-4 tracking-wide transition-colors duration-300">Web Bocket Software Pvt Ltd</div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-light transition-colors duration-300">
                    Developing robust applications using Python and React.js. Taking a leadership role in mentoring and guiding junior developers to write clean, efficient, and scalable code.
                  </p>
                </div>
              </div>

              {/* Timeline Item 2 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white dark:border-slate-900 bg-gradient-to-r from-cyan-400 to-teal-400 text-white shadow-lg shadow-cyan-500/30 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors duration-300">
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:shadow-teal-100 dark:hover:shadow-teal-900/50 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 mb-2">
                    <div className="font-bold text-xl text-slate-800 dark:text-slate-100 transition-colors duration-300">Frontend Developer </div>
                    <time className="font-mono text-xs font-bold px-3 py-1 bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-full border border-teal-100 dark:border-teal-800 uppercase tracking-widest transition-colors duration-300">Dec 2025 - Feb 2026</time>
                  </div>
                  <div className="text-cyan-600 dark:text-cyan-400 text-sm font-semibold mb-4 tracking-wide transition-colors duration-300">Hyper Digitech Group Pvt Ltd</div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-light transition-colors duration-300">
                    Engineered dynamic user interfaces utilizing React.js and Tailwind CSS. Developed a comprehensive Tour project and a Driving Agency application involving REST API integrations, alongside hands-on WordPress development.
                  </p>
                </div>
              </div>

              {/* Timeline Item 3 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white dark:border-slate-900 bg-gradient-to-r from-teal-400 to-cyan-400 text-white shadow-lg shadow-teal-500/30 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors duration-300">
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:shadow-teal-100 dark:hover:shadow-teal-900/50 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 mb-2">
                    <div className="font-bold text-xl text-slate-800 dark:text-slate-100 transition-colors duration-300">Project Associate</div>
                    <time className="font-mono text-xs font-bold px-3 py-1 bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-full border border-teal-100 dark:border-teal-800 uppercase tracking-widest transition-colors duration-300">Feb 2024 - Jul 2024</time>
                  </div>
                  <div className="text-cyan-600 dark:text-cyan-400 text-sm font-semibold mb-4 tracking-wide transition-colors duration-300">National Institute of Science Education and Research (NISER) Bhubaneswar</div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-light transition-colors duration-300">
                    Collaborated on research-oriented projects using the Python programming language and its extensive ecosystem of libraries. Provided technical guidance and mentorship to students.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Certifications Section */}
        <Certifications />

        {/* Projects Section */}
        <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-800/50 px-6 transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <AnimatedHeading>Featured Projects</AnimatedHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Project 1 */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-teal-100 dark:hover:shadow-teal-900/50 transition-all duration-500 group flex flex-col h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 text-teal-600 dark:text-cyan-400 rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:from-teal-500 group-hover:to-cyan-500 group-hover:text-white transition-all duration-300">
                    <FaVirus />
                  </div>
                  <div className="flex gap-3">
                    <a href="https://github.com/SagarikaMishra99/Covid-19-Testing-Management-system" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-500 transform hover:-translate-y-1 transition-all duration-300 text-xl" title="Source Code">
                      <FaGithub />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 transition-colors duration-300 group-hover:text-teal-500 dark:group-hover:text-teal-400">
                  COVID-19 Testing Management System
                </h3>

                <TypewriterMarkdown text="Developed a computerized and web-based **COVID-19 Testing Management System** designed to overcome local, manual diagnostic challenges. Highly customizable for retail COVID labs, it ensures daily transactions, customer tracking, and workloads are streamlined. By perfectly digitizing the infrastructure, the system **increases overall productivity**, **maximizes laboratory profit**, and **minimizes the risk of operational loss** through comprehensive digital record-keeping." speed={12} />

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {["Python", "Django", "HTML", "CSS", "JavaScript", "Bootstrap", "SQLite"].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 text-[0.7rem] sm:text-xs font-bold rounded-md uppercase tracking-wide border border-teal-100 dark:border-teal-800/50 transition-colors duration-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project 2 */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-cyan-100 dark:hover:shadow-cyan-900/50 transition-all duration-500 group flex flex-col h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-slate-700 dark:to-slate-600 text-cyan-600 dark:text-teal-400 rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:from-cyan-400 group-hover:to-teal-500 group-hover:text-white transition-all duration-300">
                    <FaMagic />
                  </div>
                  <div className="flex gap-3">
                    <a href="https://github.com/SagarikaMishra99/Gemini-clone-" className="text-slate-400 hover:text-cyan-500 transform hover:-translate-y-1 transition-all duration-300 text-xl" title="Source Code">
                      <FaGithub />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 transition-colors duration-300 group-hover:text-cyan-500 dark:group-hover:text-cyan-400">
                  Gemini Clone (Generative AI UI)
                </h3>

                <TypewriterMarkdown text="Developed a **Gemini AI-inspired** web application leveraging React.js for a highly dynamic, interactive **chat-based UI**. Utilized the **React Context API** for highly efficient state management handling user inputs, API responses, loading behaviors, and result displays. The application features **real-time user interactions**, animated loaders, and conditional rendering, all built upon a clean component architecture engineered for maximum **scalability**." speed={12} />

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {["React.js", "JavaScript", "HTML", "CSS", "Context API"].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-cyan-50 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-[0.7rem] sm:text-xs font-bold rounded-md uppercase tracking-wide border border-cyan-100 dark:border-cyan-800/50 transition-colors duration-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project 3 - Portfolio */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-purple-100 dark:hover:shadow-purple-900/50 transition-all duration-500 group flex flex-col h-full relative overflow-hidden md:col-span-2 lg:col-span-1">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-700 dark:to-slate-600 text-purple-600 dark:text-pink-400 rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:from-purple-500 group-hover:to-pink-500 group-hover:text-white transition-all duration-300">
                    <FaUserCircle />
                  </div>
                  <div className="flex gap-3">
                    <a href="https://github.com/SagarikaMishra99/Sagarika-Portfolio-React.js" className="text-slate-400 hover:text-purple-500 transform hover:-translate-y-1 transition-all duration-300 text-xl" title="Source Code">
                      <FaGithub />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 transition-colors duration-300 group-hover:text-purple-500 dark:group-hover:text-purple-400">
                  Sagarika Portfolio
                </h3>

                <TypewriterMarkdown text="Designed and developed this **premium, high-end portfolio** showcase using React.js and Tailwind CSS. Featuring **scroll-linked 3D morphological animations**, interactive UI components, and a custom **dynamic typewriter effect** for project descriptions. Implemented a fully responsive design with a seamless **Dark/Light mode** toggle, integrated contact forms via Web3Forms, and optimized for maximum visual impact and **SEO best practices**." speed={12} />

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {["React.js", "Tailwind CSS", "JavaScript", "Framer Motion", "Web3Forms"].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-[0.7rem] sm:text-xs font-bold rounded-md uppercase tracking-wide border border-purple-100 dark:border-purple-800/50 transition-colors duration-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project 4 - SagsLuxe E-commerce */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-orange-100 dark:hover:shadow-orange-900/50 transition-all duration-500 group flex flex-col h-full relative overflow-hidden md:col-span-2 lg:col-span-1">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl -z-10 group-hover:scale-150 transition-transform duration-1000"></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-slate-700 dark:to-slate-600 text-orange-600 dark:text-amber-400 rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white transition-all duration-300">
                    <FaShoppingBag />
                  </div>
                  <div className="flex gap-3">
                    <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 text-[10px] font-black rounded-full uppercase tracking-tighter animate-pulse border border-amber-200 dark:border-amber-800">Ongoing</span>
                    <a href="#" className="text-slate-400 hover:text-orange-500 transform hover:-translate-y-1 transition-all duration-300 text-xl" title="Source Code">
                      <FaGithub />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 transition-colors duration-300 group-hover:text-orange-500 dark:group-hover:text-amber-400">
                  SagsLuxe – Luxury E-commerce
                </h3>

                <TypewriterMarkdown text="Currently developing **SagsLuxe**, a high-performance **luxury e-commerce** platform inspired by Amazon and Flipkart. Built with **React.js and Tailwind CSS**, it features a premium hero slider, categorized luxury browsing, and a **real-time shopping cart/wishlist** system. A unique highlight is the **Amazon-style geolocation** integration with localStorage persistence. Designed for **scalability** and a flawless, responsive user experience across all devices." speed={12} />

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {["React.js", "Tailwind CSS", "Geolocation API", "LocalStorage", "State Management"].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-[0.7rem] sm:text-xs font-bold rounded-md uppercase tracking-wide border border-orange-100 dark:border-orange-800/50 transition-colors duration-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-800 dark:to-slate-900 px-6 relative overflow-hidden transition-colors duration-300">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-200 dark:bg-teal-900/50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 transition-colors duration-300"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-200 dark:bg-cyan-900/50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 transition-colors duration-300"></div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <AnimatedHeading>Let's Catch the Wave Together</AnimatedHeading>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto font-light transition-colors duration-300">
              I'm open to freelance opportunities and full-time roles. If you have a project in mind or just want to say hi, feel free to reach out!
            </p>
            <form className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg p-10 rounded-[2rem] shadow-xl text-left max-w-2xl mx-auto border border-white dark:border-slate-700 transition-colors duration-300" onSubmit={onSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 tracking-wide uppercase transition-colors duration-300">Name</label>
                  <input type="text" name="name" required className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent transition-all bg-slate-50/50 dark:bg-slate-900/50 dark:text-white" placeholder="Name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 tracking-wide uppercase transition-colors duration-300">Email</label>
                  <input type="email" name="email" required className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent transition-all bg-slate-50/50 dark:bg-slate-900/50 dark:text-white" placeholder="Email" />
                </div>
              </div>
              <div className="mb-8">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 tracking-wide uppercase transition-colors duration-300">Message</label>
                <textarea name="message" required rows="4" className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent transition-all bg-slate-50/50 dark:bg-slate-900/50 dark:text-white" placeholder="Your message here..."></textarea>
              </div>
              <button type="submit" className="w-full py-5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold text-lg rounded-xl hover:shadow-lg hover:shadow-teal-500/30 dark:hover:shadow-teal-900/50 transition-all duration-300 transform hover:-translate-y-1">
                Send Message
              </button>
              {result && (
                <div className="mt-6 text-center text-lg font-semibold text-teal-600 dark:text-teal-400">
                  {result}
                </div>
              )}
            </form>
          </div>
        </section>

      </main>

      <Footer />
      <ScrollToTop />
      <FloatingSocials />
    </div>
  );
}

export default App;
