import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css';

// Lazy load the heavy 3D viewer so it doesn't block initial page render
const ModelViewer = lazy(() => import("../components/ModelViewer"));

const Hero = () => {
  const heroRef = useRef(null);
  const h2HeadingRef = useRef(null);
  const paraRef = useRef(null);
  const buttonRef = useRef(null);
  const [modelScale, setModelScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setModelScale(0.85); // Mobile (smaller scale to prevent cropping)
      } else if (window.innerWidth < 1024) {
        setModelScale(0.95); // Tablet
      } else if (window.innerWidth >= 1536) {
        setModelScale(1.2); // 2K/4K Desktop
      } else {
        setModelScale(1); // Standard Desktop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center relative z-10 overflow-hidden"
    >
      {/* Premium Ambient Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#00b8b8]/10 rounded-full blur-[120px] pointer-events-none z-[-2] animate-float-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-300/30 rounded-full blur-[120px] pointer-events-none z-[-2] animate-float-delayed"></div>

      {/* Animated Architectural Grid */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-[-1] overflow-hidden">
        <div
          className="absolute inset-[-50%] w-[200%] h-[200%] animate-grid-pan"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)',
            backgroundSize: '4rem 4rem',
            maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 60%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 0%, transparent 60%)'
          }}
        ></div>
      </div>

      <div className="flex w-full max-w-7xl mx-auto px-6 pt-4 lg:pt-10 z-10 h-full items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 md:gap-6 lg:gap-12 w-full items-center">

          {/* Left Column: Text */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <h2 ref={h2HeadingRef} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-black uppercase leading-[1.05]">
              Crafting Digital <br />
              <span className="text-[#00b8b8] pb-2 inline-block relative">
                Architecture
                <span className="absolute bottom-2 left-0 w-full h-3 bg-[#00b8b8]/20 -z-10"></span>
              </span>
            </h2>

            <p ref={paraRef} className="text-sm md:text-base font-mono text-zinc-600 max-w-lg mb-10 uppercase tracking-widest leading-relaxed">
              A forward-thinking software engineer building high-performance web applications with a focus on absolute perfection in architecture and user experience.
            </p>

            <div ref={buttonRef} className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                to="/resume"
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-mono font-bold text-white uppercase tracking-wider transition-all duration-300 bg-[#008080] hover:bg-[#006666] shadow-[0_4px_14px_rgba(0,128,128,0.4)] hover:shadow-[0_6px_20px_rgba(0,128,128,0.6)] rounded-sm"
              >
                Download Resume
              </Link>
              <a
                href="https://github.com/akshaykumar401"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-mono font-bold text-[#008080] border border-[#008080]/30 bg-[#008080]/5 uppercase tracking-wider transition-all duration-300 hover:bg-[#008080]/10 hover:border-[#008080] rounded-sm"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Right Column: 3D Model */}
          <div className="w-full h-[50vh] md:h-[50vh] lg:h-[70vh] relative order-1 lg:order-2 flex items-center justify-center mt-20 lg:mt-0">
            <Suspense fallback={<div className="w-full h-full flex items-center justify-center font-mono text-sm text-[#00b8b8] uppercase tracking-widest animate-pulse">Initializing 3D Engine...</div>}>
              <ModelViewer
                modelPath="/models/robot_playground.glb"
                scale={modelScale}
                position={[0, -0.5, 0]}
                rotation={[0.1, -0.6, 0]}
                floatSpeed={2}
                className="w-full h-full"
              />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
