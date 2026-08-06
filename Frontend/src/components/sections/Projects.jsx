import React, { useRef, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import 'remixicon/fonts/remixicon.css'

import { projectsDetails } from "../../data/projects";

const Projects = ({ limit }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const projectRef = useRef(null);
  const projectContainerRef = useRef(null);
  const projectHeaderRef = useRef(null);
  const projectGridRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const container = projectContainerRef.current;
    const section = projectRef.current;
    if (!container || !section) return;

    const cards = gsap.utils.toArray(
      container.querySelectorAll(".card-container")
    );
    if (!cards.length) return;

    const timelines = cards.map((card) =>
      gsap.from(card, {
        opacity: 0,
        y: 100,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
      })
    );

    return () => {
      timelines.forEach((tl) => tl.kill());
    };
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

  const aspectRatios = ['aspect-[4/3]', 'aspect-[3/4]', 'aspect-video', 'aspect-square'];
  const displayedProjects = limit ? projectsDetails.slice(0, limit) : projectsDetails;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedProject === null) return;
      const project = displayedProjects[selectedProject];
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
  }, [selectedProject, displayedProjects]);

  return (
    <section
      ref={projectRef}
      className="flex w-full min-h-screen flex-col items-center justify-start py-24 relative z-10 bg-white"
      id="project"
    >
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
          <h2
            ref={projectHeaderRef}
            className="text-xl md:text-2xl font-mono font-bold text-black uppercase tracking-widest flex items-center"
          >
            <span className="text-[#00b8b8] mr-3">/</span> PROJECTS
          </h2>
          {limit && projectsDetails.length > limit && (
            <Link
              to="/projects"
              className="text-[#00b8b8] font-mono text-xs md:text-sm tracking-widest uppercase hover:text-black transition-colors duration-300 flex items-center whitespace-nowrap"
            >
              [ VIEW ALL PROJECTS ]
            </Link>
          )}
        </div>

        <div
          ref={projectGridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-16 gap-y-16 md:gap-y-0 w-full"
        >
          {displayedProjects.map((slide, index) => (
            <div
              key={slide.id}
              className={`card-container w-full group ${index % 2 !== 0 ? 'md:mt-32 md:-mb-32' : 'md:mb-32'}`}
            >
              <div 
                className="w-full overflow-hidden mb-6 bg-zinc-100 rounded-sm relative cursor-pointer"
                onClick={() => {
                  setSelectedProject(index);
                  setCurrentImageIndex(0);
                }}
              >
                <img
                  src={Array.isArray(slide.img) ? slide.img[0] : slide.img}
                  alt={slide.title}
                  className={`w-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105 ${aspectRatios[index % aspectRatios.length]}`}
                />
                <div className="absolute inset-0 bg-[#00b8b8]/0 group-hover:bg-[#00b8b8]/10 transition-colors duration-500 pointer-events-none mix-blend-overlay"></div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-mono font-bold text-black uppercase tracking-tight group-hover:text-[#00b8b8] transition-colors">
                    {slide.title}
                  </h3>
                  <p className="text-[#00b8b8] font-mono text-xs uppercase tracking-widest mt-1">
                    {slide.techStack.join(' · ')}
                  </p>
                </div>
                <p className="text-zinc-600 font-sans text-sm leading-relaxed line-clamp-3 pr-4">
                  {slide.description}
                </p>
                <div className="flex gap-4 pt-2 opacity-90 group-hover:opacity-100 transition-opacity">
                  <a
                    href={slide.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-4 py-2 bg-black text-white font-mono text-xs uppercase tracking-wider hover:bg-[#00b8b8] transition-all duration-300 shadow-[3px_3px_0px_0px_rgba(0,184,184,0.5)] hover:shadow-[0px_0px_0px_0px_rgba(0,184,184,1)] hover:translate-x-[3px] hover:translate-y-[3px]"
                  >
                    Live Demo <i className="ri-external-link-line ml-2"></i>
                  </a>
                  {slide.github && (
                    <a
                      href={slide.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center px-4 py-2 border border-zinc-300 text-zinc-600 font-mono text-xs uppercase tracking-wider hover:border-black hover:text-black hover:bg-zinc-50 transition-all duration-300"
                    >
                      GitHub <i className="ri-github-fill ml-2 text-sm"></i>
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
          const project = displayedProjects[selectedProject];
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

              <div className="relative w-full h-full flex flex-col items-center justify-center max-w-7xl max-h-[95vh] md:max-h-full">
                <button 
                  className="absolute top-0 right-0 md:-top-4 md:-right-8 text-white/50 hover:text-[#00b8b8] transition-colors cursor-pointer p-2 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(null);
                  }}
                >
                  <i className="ri-close-line text-4xl"></i>
                </button>
                <img 
                  src={images[currentImageIndex]} 
                  alt={`${project.title} - preview ${currentImageIndex + 1}`} 
                  className="max-w-full max-h-[80vh] md:max-h-[85vh] object-contain shadow-2xl cursor-default rounded-sm select-none"
                  onClick={(e) => e.stopPropagation()}
                />
                <div className="text-center mt-4 md:mt-6" onClick={(e) => e.stopPropagation()}>
                  <h3 className="text-white font-mono font-bold text-lg md:text-xl uppercase tracking-widest">{project.title}</h3>
                  {images.length > 1 && (
                    <p className="text-white/50 font-mono text-xs md:text-sm mt-1 md:mt-2">{currentImageIndex + 1} / {images.length}</p>
                  )}
                </div>
              </div>
            </div>
          );
        })(),
        document.body
      )}
    </section>
  );
};

export default Projects;
