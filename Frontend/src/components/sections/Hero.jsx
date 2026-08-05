import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css';

const Hero = () => {
  const heroRef = useRef(null);
  const h2HeadingRef = useRef(null);
  const paraRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    let herotl = gsap.timeline();

    const elementsToAnimate = [
      h2HeadingRef.current,
      paraRef.current,
      buttonRef.current,
    ];

    herotl.fromTo(elementsToAnimate,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: "power4.out", stagger: 0.1, clearProps: "transform" }
    );
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="flex min-h-screen w-full flex-col items-center justify-center px-6 max-w-5xl mx-auto relative z-10"
    >
      {/* Architectural Background Pattern */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-[-1]"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(0,184,184,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,184,184,0.1) 1px, transparent 1px)',
          backgroundSize: '3rem 3rem',
          maskImage: 'radial-gradient(circle at center, black 10%, transparent 60%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 10%, transparent 60%)'
        }}>
      </div>

      <div className="flex flex-col items-center text-center z-10 w-full pt-10">
        <h2 ref={h2HeadingRef} className="text-5xl md:text-7xl lg:text-[6rem] font-bold tracking-tighter mb-4 text-black uppercase leading-[1.1]">
          Crafting Digital <br />
          <span className="text-[#00b8b8] pb-2 inline-block relative">
            Architecture
            <span className="absolute bottom-1 left-0 w-full h-2 bg-[#00b8b8]/20 -z-10"></span>
          </span>
        </h2>

        <p ref={paraRef} className="text-sm md:text-base font-mono text-zinc-600 max-w-2xl mb-12 uppercase tracking-widest leading-relaxed">
          A forward-thinking software engineer building high-performance web applications with a focus on absolute perfection in architecture and user experience.
        </p>

        <div ref={buttonRef} className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/resume"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-mono font-bold text-white uppercase tracking-wider transition-all duration-300 bg-[#008080] hover:bg-[#006666] shadow-[0_4px_14px_rgba(0,128,128,0.4)] hover:shadow-[0_6px_20px_rgba(0,128,128,0.6)]"
          >
            Download Resume
          </Link>
          <a
            href="https://github.com/akshaykumar401"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-mono font-bold text-[#008080] border border-[#008080]/30 bg-[#008080]/5 uppercase tracking-wider transition-all duration-300 hover:bg-[#008080]/10 hover:border-[#008080]"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
