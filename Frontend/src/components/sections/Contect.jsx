import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contect = () => {
  const contectRef = useRef(null);
  const formRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    // GSAP animations for the contact section
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: contectRef.current,
        start: "top 80%",
        end: "top 50%",
        toggleActions: "play none none reverse",
      }
    });

    tl.fromTo(headerRef.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    ).fromTo(formRef.current, 
      { opacity: 0, y: 40, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.2)" },
      "-=0.4"
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      id="contect"
      ref={contectRef}
      className="flex w-full min-h-[80vh] py-24 flex-col items-center justify-center relative z-10"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div ref={headerRef} className="text-center mb-12 z-10 relative px-4">
        <h2 className="text-4xl md:text-6xl font-bold font-heading text-white mb-4">
          <span className="gradient-text pb-2 inline-block">Get In Touch</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Have a project in mind, looking for a developer, or just want to say hi? Feel free to drop a message!
        </p>
      </div>

      <div 
        ref={formRef}
        className="w-full max-w-3xl px-6 z-10"
      >
        <form className="glass p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/10 relative overflow-hidden group active:border-white/20 transition-colors">
          {/* Subtle animated border top */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 opacity-50"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex flex-col space-y-2">
              <label htmlFor="name" className="text-gray-300 text-sm font-medium ml-2">Your Name</label>
              <input 
                type="text" 
                id="name" 
                placeholder="John Doe" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                required
              />
            </div>
            
            <div className="flex flex-col space-y-2">
              <label htmlFor="email" className="text-gray-300 text-sm font-medium ml-2">Your Email</label>
              <input 
                type="email" 
                id="email" 
                placeholder="john@example.com" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all duration-300"
                required
              />
            </div>
          </div>

          <div className="flex flex-col space-y-2 mb-8">
            <label htmlFor="message" className="text-gray-300 text-sm font-medium ml-2">Message</label>
            <textarea 
              id="message" 
              rows="5" 
              placeholder="Tell me about your project..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 resize-y"
              required
            ></textarea>
          </div>

          <div className="flex justify-center">
            <button 
              type="submit"
              className="group relative flex items-center justify-center px-10 py-4 text-base font-semibold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:-translate-y-1 w-full md:w-auto"
            >
              <span className="mr-2">Send Message</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contect;