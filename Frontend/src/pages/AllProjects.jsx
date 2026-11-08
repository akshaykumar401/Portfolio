import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { projectsDetails } from '../data/projects';
import 'remixicon/fonts/remixicon.css';

const AllProjects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const tableRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (tableRef.current) {
      const rows = tableRef.current.querySelectorAll('tbody tr');
      gsap.fromTo(
        rows,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, []);

  useEffect(() => {
    if (selectedProject !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedProject === null) return;
      const project = projectsDetails[selectedProject];
      const images = Array.isArray(project.img) ? project.img : (project.images || [project.img]);

      if (e.key === 'ArrowLeft' && images.length > 1) {
        setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        setCurrentImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, currentImageIndex]);

  return (
    <div className="min-h-screen bg-white py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-[#00b8b8]/[0.03] rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <header className="mb-20">
          <Link
            to="/"
            className="inline-flex items-center text-[#00b8b8] hover:text-black font-mono text-sm tracking-widest uppercase mb-8 transition-colors duration-300"
          >
            <i className="ri-arrow-left-line mr-2"></i>
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold font-sans tracking-tight mb-6 text-black">
            All Projects
          </h1>
          <p className="text-zinc-500 font-mono text-sm leading-relaxed uppercase tracking-widest max-w-2xl">
            A complete archive of the things I've built, open-sourced, and experimented with.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-24" ref={tableRef}>
          {projectsDetails.map((project, index) => (
            <div 
              key={project.id} 
              className="card-container group flex flex-col bg-white border border-black/10 rounded-2xl overflow-hidden hover:shadow-[0_20px_40px_rgba(0,184,184,0.08)] hover:-translate-y-2 transition-all duration-500"
            >
              <div 
                className="w-full aspect-video overflow-hidden relative bg-zinc-100 cursor-pointer"
                onClick={() => {
                  setSelectedProject(index);
                  setCurrentImageIndex(0);
                }}
              >
                <img 
                  src={Array.isArray(project.img) ? project.img[0] : project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-[#00b8b8]/0 group-hover:bg-[#00b8b8]/20 transition-colors duration-500 pointer-events-none mix-blend-overlay"></div>
              </div>
              
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-bold font-sans text-black tracking-tight group-hover:text-[#00b8b8] transition-colors mb-3">
                  {project.title}
                </h3>
                
                <p className="text-zinc-600 font-sans text-sm leading-relaxed line-clamp-3 mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-zinc-50 border border-zinc-200 text-zinc-600 text-[10px] font-mono uppercase tracking-wider rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-5 border-t border-black/5 mt-auto">
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center text-black hover:text-[#00b8b8] font-mono text-xs uppercase tracking-widest transition-colors"
                    >
                      Live Demo <i className="ri-arrow-right-up-line ml-1.5 text-base"></i>
                    </a>
                  )}
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center text-zinc-400 hover:text-black font-mono text-xs uppercase tracking-widest transition-colors"
                    >
                      GitHub <i className="ri-github-fill ml-1.5 text-base"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Size Image Modal */}
      {selectedProject !== null && createPortal(
        (() => {
          const project = projectsDetails[selectedProject];
          const images = Array.isArray(project.img) ? project.img : (project.images || [project.img]);

          return (
            <div 
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-8 lg:p-12 cursor-zoom-out opacity-0 animate-[fadeIn_0.2s_ease-out_forwards]"
              onClick={() => setSelectedProject(null)}
              style={{ animationName: 'fadeIn' }}
            >
              <style>{`
                @keyframes fadeIn {
                  from { opacity: 0; }
                  to { opacity: 1; }
                }
              `}</style>
              
              {images.length > 1 && (
                <>
                  <button 
                    className="absolute left-0 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-4 z-20 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
                    }}
                  >
                    <i className="ri-arrow-left-s-line text-5xl md:text-6xl"></i>
                  </button>

                  <button 
                    className="absolute right-0 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-4 z-20 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
                    }}
                  >
                    <i className="ri-arrow-right-s-line text-5xl md:text-6xl"></i>
                  </button>
                </>
              )}

              <div className="relative w-full h-full flex flex-col items-center justify-center max-w-7xl max-h-[95vh] md:max-h-full py-4 md:py-8">
                <button 
                  className="absolute top-0 right-0 md:-top-0 md:-right-8 text-white/50 hover:text-[#00b8b8] transition-colors cursor-pointer p-2 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(null);
                  }}
                >
                  <i className="ri-close-line text-4xl"></i>
                </button>
                
                <div className="flex-1 min-h-0 w-full flex items-center justify-center mt-6 md:mt-0">
                  <img 
                    src={images[currentImageIndex]} 
                    alt={`${project.title} - preview ${currentImageIndex + 1}`} 
                    className="max-w-full max-h-full object-contain shadow-2xl cursor-default rounded-sm select-none"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                
                <div className="flex-shrink-0 text-center mt-6 max-w-4xl px-4 md:px-0 w-full" onClick={(e) => e.stopPropagation()}>
                  <h3 className="text-white font-mono font-bold text-xl md:text-2xl uppercase tracking-widest">{project.title}</h3>
                  
                  {images.length > 1 && (
                    <p className="text-[#00b8b8] font-mono text-xs md:text-sm mt-2 font-bold">{currentImageIndex + 1} / {images.length}</p>
                  )}
                  
                  <p className="text-white/80 font-sans text-sm md:text-base mt-4 leading-relaxed max-w-3xl mx-auto line-clamp-4 md:line-clamp-none">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-white/10 text-white/90 text-[10px] md:text-xs font-mono uppercase tracking-wider rounded-sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-center gap-3 mt-5">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-black bg-white hover:bg-[#00b8b8] hover:text-white transition-colors px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider font-bold">
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white border border-white/30 hover:bg-white hover:text-black transition-colors px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider">
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })(),
        document.body
      )}
    </div>
  );
};

export default AllProjects;
