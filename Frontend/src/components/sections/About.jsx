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
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent"></div>
      
      <div className="max-w-6xl w-full px-8 md:px-12 py-12 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        
        <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left">
          <h2 ref={aboutHeaderRef} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-black uppercase tracking-tighter leading-[1.1]">
            Precision <br/>
            <span className="text-[#00b8b8]">Meets</span> <br/>
            Creativity
          </h2>
          
          <p ref={aboutParaRef} className="text-zinc-600 leading-relaxed font-sans text-sm md:text-base">
            I am a passionate software engineer with a strong foundation in full-stack development and a drive to build scalable, user-centric applications. I thrive in dynamic environments where I can tackle complex technical challenges, optimize performance, and deliver high-quality code. <br/><br/>
            With an eye for clean architecture and modern design patterns, I continuously explore emerging technologies to refine my craft and contribute to impactful projects.
          </p>
        </div>

        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-black/10 shadow-[0_20px_40px_rgba(0,0,0,0.05)] bg-[#fafafa]">
             {/* Using a placeholder since I don't have access to the exact profile image here, but I can use an img tag and import it */}
             <img src="/src/assets/images/Profile.jpeg" alt="Akshay Profile" className="w-full h-full object-cover filter grayscale-[100%] hover:grayscale-0 transition-all duration-700" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
