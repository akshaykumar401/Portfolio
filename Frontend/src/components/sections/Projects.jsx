import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import 'remixicon/fonts/remixicon.css'

const Projects = () => {
  const projectRef = useRef();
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
    // Guard against SSR
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const container = projectContainerRef.current;
    const section = projectRef.current;
    if (!container || !section) return;

    // Use container-scoped selection to avoid querying the whole document
    const cards = gsap.utils.toArray(
      container.querySelectorAll(".card-container")
    );
    if (!cards.length) return;

    const totalMovement = () => container.scrollWidth - window.innerWidth;

    // 1. The Main Horizontal Scroll Animation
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

    // 2. The "Active & Seen" Logic
    const timelines = cards.map((card) =>
      gsap
        .timeline({
          scrollTrigger: {
            trigger: card,
            containerAnimation: mainTween,
            start: "left 65%",
            end: "right 35%",
            scrub: true,
          },
        })
        .fromTo(
          card,
          { scale: 0.7, opacity: 0.3, filter: "blur(10px)" },
          { scale: 1.1, opacity: 1, filter: "blur(0px)", duration: 1 }
        )
        .to(
          card,
          { scale: 0.7, opacity: 0.3, filter: "blur(10px)", duration: 1 },
          "+=0.5"
        )
    );

    // Cleanup on unmount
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
      className="bg-neutral-50 h-screen w-full overflow-hidden"
    >
      <div className="h-8 mt-[70px] flex items-center justify-center">
        <h2 className="text-4xl font-['Pacifico'] font-light">Projects</h2>
      </div>

      <div className="h-[70vh] mt-8 flex items-center">
        <div
          ref={projectContainerRef}
          className="flex flex-row gap-12 items-center px-[35vw]"
        >
          {projectsDetails.map((slide) => (
            <div
              key={slide.id}
              className="card-container w-[12rem] sm:w-[15rem] md:w-[20rem] lg:w-[25rem] flex-shrink-0"
            >
              <div className="w-full bg-white rounded-[2.5rem] px-6 shadow-[0_20px_50px_rgba(0,0,0,0.1)] text-center">
                <img
                  src={slide.img}
                  alt="Slide"
                  className="w-full aspect-video object-cover rounded-[1.5rem] mb-6"
                />

                <div className="space-y-2">
                  {/* Project Title */}
                  <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                    Tic Tac Toe Game
                  </h2>
                  {/* Project Description */}
                  <p className="text-gray-500 text-sm leading-relaxed max-w-[250px] mx-auto">
                    A classic Tic Tac Toe game built with React, featuring a
                    sleek design and interactive gameplay.
                  </p>
                  <div className="pb-4">
                    <button className="cursor-pointer mt-4 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
                      <i className="ri-arrow-right-up-line"></i>
                    </button>
                    <button className="cursor-pointer mt-4 ml-4 px-4 py-2 bg-gray-300 text-gray-700 rounded-full hover:bg-gray-400 transition">
                      <i className="ri-github-line"></i>
                    </button>
                    <button className="cursor-pointer mt-4 ml-4 px-4 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition">
                      <i className="ri-eye-line"></i>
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
