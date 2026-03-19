import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import 'remixicon/fonts/remixicon.css'

const Projects = () => {
  const projectRef = useRef(null);
  const projectContainerRef = useRef(null);

  const projectsDetails = [
    {
      id: 1,
      title: "What happened in Thailand?",
      img: "https://picsum.photos/id/10/800/450",
      github: "",
      live: "",
      description:"",
      techStack:[""],
    },
    {
      id: 2,
      title: "Exploring the Springs",
      img: "https://picsum.photos/id/11/800/450",
      github: "",
      live: "",
      description:"",
      techStack:[""],
    },
    {
      id: 3,
      title: "Manatee Coexistence",
      img: "https://picsum.photos/id/12/800/450",
      github: "",
      live: "",
      description:"",
      techStack:[""],
    },
    {
      id: 4,
      title: "Wildlife Wonders",
      img: "https://picsum.photos/id/13/800/450",
      github: "",
      live: "",
      description:"",
      techStack:[""],
    },
  ];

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

    const totalMovement = () => container.scrollWidth - window.innerWidth;

    const mainTween = gsap.to(cards, {
      x: () => -(totalMovement() || 0),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin: true,
        start: "top top",
        end: () => `+=${Math.max(0, totalMovement())}`,
        snap: 1 / ( cards.length - 1),
        scrub: true,
      },
    });

    const timelines = cards.map((card) =>
      gsap
        .timeline({
          scrollTrigger: {
            trigger: card,
            containerAnimation: mainTween,
            start: "center 85%",
            end: "center 15%",
            scrub: true,
          },
        })
        .fromTo(
          card,
          { scale: 0.8, opacity: 0.3, filter: "blur(5px)" },
          { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1 }
        )
        .to(
          card,
          { scale: 0.8, opacity: 0.3, filter: "blur(5px)", duration: 1 },
          "+=0.5"
        )
    );

    return () => {
      timelines.forEach((tl) => tl.kill());
      mainTween.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      id="project"
      ref={projectRef}
      className="h-screen w-full overflow-hidden relative z-10"
    >
      <div className="h-24 mt-[70px] flex items-center justify-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white font-heading">
          <span className="gradient-text pb-2">Projects</span>
        </h2>
      </div>

      <div className="h-[70vh] flex items-center">
        <div
          ref={projectContainerRef}
          className="flex flex-row gap-6 md:gap-12 items-center px-[10vw] md:px-[35vw]"
        >
          {projectsDetails.map((slide) => (
            <div
              key={slide.id}
              className="card-container w-[80vw] sm:w-[20rem] md:w-[24rem] lg:w-[28rem] flex-shrink-0"
            >
              <div className="w-full glass rounded-[2.5rem] p-6 shadow-2xl text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <img
                  src={slide.img}
                  alt="Slide"
                  className="w-full aspect-video object-cover rounded-[1.5rem] mb-6 relative z-10"
                />

                <div className="space-y-3 relative z-10">
                  <h3 className="text-2xl font-bold text-white leading-tight">
                    Tic Tac Toe Game
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-[250px] mx-auto">
                    A classic Tic Tac Toe game built with React, featuring a
                    sleek design and interactive gameplay.
                  </p>
                  <div className="pt-2 pb-2 flex justify-center gap-4">
                    <button className="flex items-center justify-center w-10 h-10 bg-blue-600/80 hover:bg-blue-500 text-white rounded-full transition-colors backdrop-blur-md">
                      <i className="ri-arrow-right-up-line text-lg"></i>
                    </button>
                    <button className="flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md border border-white/10">
                      <i className="ri-github-line text-lg"></i>
                    </button>
                    <button className="flex items-center justify-center w-10 h-10 bg-purple-600/80 hover:bg-purple-500 text-white rounded-full transition-colors backdrop-blur-md">
                      <i className="ri-eye-line text-lg"></i>
                    </button>
                  </div>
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
