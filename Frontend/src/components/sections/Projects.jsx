import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import 'remixicon/fonts/remixicon.css'
import ChatBot from "../../assets/images/Chat Bot.png";
import TicTacToe from "../../assets/images/Tic Tac Toe.png";
import Khabri from "../../assets/images/Khabri.png";
import Calculator from "../../assets/images/Calculator.png";
import Lio from "../../assets/images/Lio.png";

const Projects = () => {
  const projectRef = useRef(null);
  const projectContainerRef = useRef(null);

  const projectsDetails = [
    {
      id: 1,
      title: "Chat Bot",
      img: ChatBot,
      github: "https://github.com/akshaykumar401/Chat-Bot.",
      live: "https://akshaykumar401.github.io/Chat-Bot./",
      description: "A responsive chatbot website with a modern user interface. It uses Gemini API to provide intelligent responses to user queries. The project features a clean design, smooth animations, and an intuitive user experience.",
      techStack: ['HTML', 'CSS', 'JavaScript', 'API', 'Node',],
    },
    {
      id: 2,
      title: "Tic Tac Toe",
      img: TicTacToe,
      github: "https://github.com/akshaykumar401/tic-tac-toe",
      live: "https://tic-tac-toe-t6yk.onrender.com/",
      description: "A responsive tic tac toe website with a modern user interface. It uses Flask-SocketIO to provide real-time game experience. The project features a clean design, smooth animations, and an intuitive user experience.",
      techStack: ['Python', 'Flask', 'Tailwind CSS', 'Flask-SocketIO', 'JavaScript'],
    },
    {
      id: 3,
      title: "Khabri",
      img: Khabri,
      github: "https://github.com/akshaykumar401/khabri-web",
      live: "https://khabri-web.vercel.app/",
      description: "A responsive news website with a modern user interface. It uses Express to provide real-time news experience. The project features a clean design, smooth animations, and an intuitive user experience.",
      techStack: ['React', 'Tailwind CSS', 'Express', 'MongoDB', 'Node'],
    },
    {
      id: 4,
      title: "Calculator",
      img: Calculator,
      github: "https://github.com/akshaykumar401/web-claculator",
      live: "https://akshaykumar401.github.io/web-claculator/",
      description: "A responsive calculator website with a modern user interface. It uses JavaScript to provide real-time calculation experience. The project features a clean design, smooth animations, and an intuitive user experience.",
      techStack: ['HTML', "CSS", "JavaScript"],
    },
    {
      id: 5,
      title: "Lio.",
      img: Lio,
      github: "https://github.com/akshaykumar401/Lio",
      live: "https://lio-orcin.vercel.app/",
      description: "A full-stack URL shortener with click tracking, custom aliases, and user authentication.",
      techStack: ['React', 'jwt', 'express', 'typescript', 'mongodb', 'tailwind css', 'redux-toolkit'],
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
        snap: 1 / (cards.length - 1),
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
          <span className="gradient-text pb-1">Projects</span>
        </h2>
      </div>

      <div className="h-[70vh] flex items-center">
        <div
          ref={projectContainerRef}
          className="flex flex-row gap-4 md:gap-12 items-center px-[10vw] md:px-[35vw]"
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
                    {slide.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-[400px] mx-auto">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {slide.techStack.map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-white/10 text-white text-xs rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="pt-2 pb-2 flex justify-center gap-4">
                    <Link
                      className="flex items-center justify-center w-30 h-10 bg-blue-600/80 hover:bg-blue-500 text-white rounded-full transition-colors backdrop-blur-md"
                      target="_blank"
                      to={slide.live}
                      title="View Project"
                    >
                      <i className="ri-arrow-right-up-line text-lg"></i>
                    </Link>
                    <Link
                      className="flex items-center justify-center w-30 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md border border-white/10"
                      target="_blank"
                      to={slide.github}
                      title="View Source Code"
                    >
                      <i className="ri-github-line text-lg"></i>
                    </Link>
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
