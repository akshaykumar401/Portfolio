import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { projectsDetails } from '../data/projects';
import 'remixicon/fonts/remixicon.css';

const AllProjects = () => {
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
          {projectsDetails.map((project) => (
            <div 
              key={project.id} 
              className="card-container group flex flex-col bg-white border border-black/10 rounded-2xl overflow-hidden hover:shadow-[0_20px_40px_rgba(0,184,184,0.08)] hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-full aspect-video overflow-hidden relative bg-zinc-100">
                <img 
                  src={project.img} 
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
    </div>
  );
};

export default AllProjects;
