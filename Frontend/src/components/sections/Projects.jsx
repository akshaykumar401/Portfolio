import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import 'remixicon/fonts/remixicon.css'

import { projectsDetails } from "../../data/projects";

const Projects = ({ limit }) => {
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

  const aspectRatios = ['aspect-[4/3]', 'aspect-[3/4]', 'aspect-video', 'aspect-square'];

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
          {(limit ? projectsDetails.slice(0, limit) : projectsDetails).map((slide, index) => (
            <div
              key={slide.id}
              className={`card-container w-full group ${index % 2 !== 0 ? 'md:mt-32 md:-mb-32' : 'md:mb-32'}`}
            >
              <div className="w-full overflow-hidden mb-6 bg-zinc-100 rounded-sm relative">
                <img
                  src={slide.img}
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
    </section>
  );
};

export default Projects;
