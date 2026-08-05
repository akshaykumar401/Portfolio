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
  const projectHeaderRef = useRef(null);
  const projectGridRef = useRef(null);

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

    // Simple fade-up animation for cards as they scroll into view
    const timelines = cards.map((card) =>
      gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
      })
    );

    return () => {
      timelines.forEach((tl) => tl.kill());
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={projectRef}
      className="flex w-full min-h-screen flex-col items-center justify-start py-20 relative z-10"
      id="project"
    >
      <div className="w-full max-w-6xl mx-auto px-6">
        <h2
          ref={projectHeaderRef}
          className="text-xl md:text-2xl font-mono font-bold text-black uppercase tracking-widest mb-16 flex items-center"
        >
          <span className="text-[#00b8b8] mr-3">/</span> SELECTED WORKS
        </h2>

        <div
          ref={projectGridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 w-full"
        >
          {projectsDetails.map((slide) => (
            <div
              key={slide.id}
              className="card-container w-full"
            >
              <div className="w-full h-full bg-white rounded-xl text-left relative overflow-hidden group hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 flex flex-col border border-black/5">

                <div className="overflow-hidden relative z-10 bg-black">
                  <img
                    src={slide.img}
                    alt="Slide"
                    className="w-full aspect-[4/3] object-cover transform transition-transform duration-700 group-hover:scale-105 filter grayscale-[80%] group-hover:grayscale-0 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1.5 border border-white/10">
                    <span className="text-xs font-mono text-white tracking-widest uppercase">{slide.title}</span>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-4 relative z-10 flex-grow flex flex-col">
                  <p className="text-zinc-600 text-sm font-sans leading-relaxed flex-grow">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {slide.techStack.map((tech, index) => (
                      <span key={index} className="text-[#00b8b8] text-[10px] font-mono uppercase tracking-wider">
                        {tech} {index < slide.techStack.length - 1 && "/"}
                      </span>
                    ))}
                  </div>
                  <div className="pt-6 flex gap-4">
                    <Link
                      className="flex items-center justify-center px-5 h-10 bg-[#008080] hover:bg-[#006666] text-white transition-all hover:scale-105 font-mono text-xs uppercase tracking-wider shadow-[0_4px_14px_rgba(0,128,128,0.3)]"
                      target="_blank"
                      to={slide.live}
                      title="View Live"
                    >
                      <span className="mr-2">Live Demo</span>
                      <i className="ri-arrow-right-up-line text-sm"></i>
                    </Link>
                    <Link
                      className="flex items-center justify-center w-10 h-10 bg-transparent text-zinc-500 border border-zinc-200 transition-all hover:bg-zinc-100 hover:text-black hover:scale-105"
                      target="_blank"
                      to={slide.github}
                      title="Source Code"
                    >
                      <i className="ri-github-line text-sm"></i>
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
