import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

const Hero = () => {
  const heroRef = useRef(null);
  const devSkillDisplayRef = useRef(null);

  const h2HeadingRef = useRef(null);
  const h3HeadingRef = useRef(null);
  const paraRef = useRef(null);
  const buttonRef = useRef(null);
  const imgRef = useRef(null);

  const [count, setCount] = useState(0);
  const [displayedSkill, setDisplayedSkill] = useState("");

  const devSkills = [
    "Software Engineer",
    "Full Stack Developer",
    "Creative Coder",
    "UI/UX Enthusiast",
    "Problem Solver",
  ];

  const setSkillByIndex = (idx) => {
    const clusteredText = devSkills[idx]
      .split("")
      .map((ch) => `<span class="devSkillChar inline-block">${ch === " " ? "&nbsp;" : ch}</span>`)
      .join("");
    setDisplayedSkill(clusteredText);
  };

  useEffect(() => {
    setSkillByIndex(0);
    heroRef.current = heroRef.current || {};

    heroRef.current.skillTicker = setInterval(() => {
      setCount((prev) => {
        const next = prev < devSkills.length - 1 ? prev + 1 : 0;
        setSkillByIndex(next);
        return next;
      });
    }, 4000);

    return () => {
      if (heroRef.current?.skillTicker) {
        clearInterval(heroRef.current.skillTicker);
        heroRef.current.skillTicker = null;
      }
    };
  }, []);

  useEffect(() => {
    let herotl = gsap.timeline();

    const elementsToAnimate = [
      h2HeadingRef.current,
      h3HeadingRef.current,
      paraRef.current,
      buttonRef.current,
    ];

    if (window.innerWidth <= 768) {
      herotl.fromTo(imgRef.current, 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.5, ease: "power3.out", clearProps: "transform" }
      );
      herotl.fromTo(elementsToAnimate, 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.15, clearProps: "transform" }
      );
    } else {
      herotl.fromTo(elementsToAnimate, 
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out", stagger: 0.2, clearProps: "transform" }
      );
      herotl.fromTo(imgRef.current, 
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power3.out", clearProps: "transform" }, "-=0.6"
      );
    }
  }, []);

  useEffect(() => {
    if (!displayedSkill) return;
    gsap.fromTo(
      ".devSkillChar",
      { y: 20, opacity: 0, filter: "blur(10px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.4,
        stagger: 0.03,
        ease: "power3.out",
        overwrite: "auto"
      }
    );
  }, [displayedSkill]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="flex min-h-[90vh] w-full flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 max-w-7xl mx-auto"
    >
      <div className="flex flex-col items-center md:items-start text-center md:text-left mt-10 md:mt-0 z-10 md:w-1/2">
        <h2 ref={h2HeadingRef} className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          Hi, I'm <br />
          <span className="gradient-text font-extrabold pb-2 inline-block">Akshay Kumar</span>
        </h2>
        
        <h3 ref={h3HeadingRef} className="text-2xl md:text-3xl font-medium mb-6 text-gray-300 h-[40px] flex items-center justify-center md:justify-start">
          <span className="mr-2">I am a</span>
          <span ref={devSkillDisplayRef} className="text-blue-400 font-semibold inline-flex relative overflow-hidden">
            {displayedSkill && (
              <span dangerouslySetInnerHTML={{ __html: displayedSkill }} />
            )}
          </span>
        </h3>
        
        <p ref={paraRef} className="text-lg md:text-xl text-gray-400 max-w-lg mb-10 leading-relaxed">
          I'm a software engineer dedicated to building clean, efficient, and
          intuitive digital products. I love turning complex problems into
          elegant solutions through thoughtful code and modern technologies.
        </p>
        
        <Link
          ref={buttonRef}
          to="/resume"
          className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:-translate-y-1"
        >
          Download Resume
        </Link>
      </div>

      <div className="relative z-10 w-full md:w-1/2 flex justify-center mt-20 md:mt-0">
        <div ref={imgRef} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative h-64 w-64 md:h-[400px] md:w-[400px] rounded-[2rem] overflow-hidden glass p-2">
            <img
              src="https://imgs.search.brave.com/-IRpD_Q_-0MUfxh7e1z7GKZU7tRAo4gYbpZz4Ei7Yuo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTI3/NjU1NTk5L3ZlY3Rv/ci9zYW50YS1oYXBw/eS1zZWxmaWUuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPWtu/d014X3JsNkxlVHd1/aldza0pHdjZnNHNy/c0ZJdV95blItNkFK/M2dvUTQ9"
              alt="Akshay Kumar"
              className="w-full h-full object-cover rounded-[1.5rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
