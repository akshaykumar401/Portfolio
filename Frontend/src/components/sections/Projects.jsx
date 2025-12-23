import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Projects = () => {
  const projectRef = useRef();
  const projectContainerRef = useRef(null);

  const projectsDetails = [
    {
      id: 1,
      title: "What happened in Thailand?",
      img: "https://picsum.photos/id/10/800/450",
    },
    {
      id: 2,
      title: "Exploring the Springs",
      img: "https://picsum.photos/id/11/800/450",
    },
    {
      id: 3,
      title: "Manatee Coexistence",
      img: "https://picsum.photos/id/12/800/450",
    },
    {
      id: 4,
      title: "Wildlife Wonders",
      img: "https://picsum.photos/id/13/800/450",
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

    // 1. Setup the main horizontal scroll
    const mainTween = gsap.to(cards, {
      x: () =>
        -(
          container.scrollWidth -
          window.innerWidth / 2 -
          (cards[0].offsetWidth || 0) / 2
        ),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 0.2,
        start: "top top",
        end: () => `+=${container.scrollWidth}`,
        snap: 1 / (cards.length - 1),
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
              className="card-container w-[30vw] flex-shrink-0"
            >
              <div className="w-full bg-white rounded-[2.5rem] px-6 shadow-[0_20px_50px_rgba(0,0,0,0.1)] text-center">
                <img
                  src={slide.img}
                  alt="Slide"
                  className="w-full aspect-video object-cover rounded-[1.5rem] mb-6"
                />

                <div className="space-y-4">
                  <div className="flex justify-center text-orange-400 text-lg">
                    ★★★★★
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                    {slide.title}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-[250px] mx-auto">
                    Kayaks crowd Three Sisters Springs, where people and
                    manatees maintain controversial coexistence.
                  </p>
                  <button className="text-blue-600 font-bold flex items-center justify-center w-full group">
                    Find Out More
                    <span className="ml-1 text-2xl transition-transform group-hover:translate-x-1">
                      ›
                    </span>
                  </button>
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
