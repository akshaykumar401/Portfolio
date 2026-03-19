import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  const aboutHeaderRef = useRef(null);
  const aboutParaRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutRef.current,
        start: "top 80%",
        end: "top 50%",
        toggleActions: "play none none reverse",
      }
    });

    tl.fromTo(
      aboutHeaderRef.current, 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    ).fromTo(
      aboutParaRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      id="about"
      ref={aboutRef}
      className="flex w-full min-h-[60vh] flex-col items-center justify-center py-20 relative z-10"
    >
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent opacity-50"></div>
      
      <h2 ref={aboutHeaderRef} className="text-4xl md:text-5xl font-bold text-center mb-10 text-white font-heading">
        <span className="gradient-text pb-2">About</span> Me
      </h2>

      <div className="max-w-4xl px-8 md:px-12 py-10 glass rounded-3xl text-lg text-center md:text-left shadow-2xl relative overflow-hidden">
        {/* Subtle inner glow */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-50"></div>
        
        <p ref={aboutParaRef} className="text-gray-300 leading-relaxed font-sans text-lg md:text-xl">
          I'm someone who loves creating, learning, and exploring new ideas. I enjoy working on projects that let me mix creativity with curiosity, and I’m always looking for ways to grow and improve. Whether I’m experimenting with something new or refining my skills, I try to bring positivity, openness, and genuine enthusiasm into everything I do. I love connecting with people, sharing ideas, and building things that feel meaningful—and I’m excited to keep learning and creating along the way.
        </p>
      </div>
    </section>
  );
};

export default About;
