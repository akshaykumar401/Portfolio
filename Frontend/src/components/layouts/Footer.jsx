import { useRef, useEffect } from "react";
import "remixicon/fonts/remixicon.css";
import useScrollToSection from "../../hooks/useScrollToSection";
import { Link } from "react-router-dom";
import gsap from "gsap";

const Footer = () => {
  const footerRef = useRef(null);
  const footerContentRef = useRef(null);
  const footerCopyrightRef = useRef(null);
  const scrollToSection = useScrollToSection();

  // Handling Scroll Navigation...
  const handleNavigation = (page) => {
    scrollToSection(page);
  };

  useEffect(() => {
    gsap.from(footerRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      // delay: 0.5,
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top 80%",
      }
    })
  }, []);

  return (
    <div ref={footerRef} className="w-full h-auto bg-[#fafafa] border-t border-black/5 text-black shadow-[0_-10px_30px_rgba(0,0,0,0.02)]">
      {/* Section for Footer Content */}
      <section
        ref={footerContentRef}
        className="w-full h-5/6 flex md:flex-row flex-col items-center gap-6 md:gap-0 mb-4 md:items-start pt-10 justify-around"
      >
        <div className="w-[80%] md:w-1/4 flex flex-col items-center gap-2">
          <h2 className="text-xl font-bold font-mono tracking-widest uppercase">Akshay Kumar</h2>
          <p className="text-zinc-500 text-sm text-center">
            Show casing my skills and projects through a personal portfolio
            website and impactful digital presence.
          </p>
        </div>
        <div className="w-[80%] md:w-1/4 flex flex-col items-center gap-2">
          <h3 className="text-xl font-bold font-mono tracking-widest uppercase">Quick Links</h3>
          <div>
            <ul className="flex flex-col gap-1 text-center">
              <li>
                <button
                  onClick={() => handleNavigation("hero")}
                  className="cursor-pointer text-sm text-zinc-500 hover:text-[#00b8b8] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("about")}
                  className="cursor-pointer text-sm text-zinc-500 hover:text-[#00b8b8] transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("skill")}
                  className="cursor-pointer text-sm text-zinc-500 hover:text-[#00b8b8] transition-colors"
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("project")}
                  className="cursor-pointer text-sm text-zinc-500 hover:text-[#00b8b8] transition-colors"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("contect")}
                  className="cursor-pointer text-sm text-zinc-500 hover:text-[#00b8b8] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-[80%] md:w-1/4 flex flex-col items-center gap-2">
          <h3 className="text-xl font-bold font-mono tracking-widest uppercase mb-2">Connect</h3>
          <div className="flex gap-4 text-2xl text-black">
            <Link
              target="_blank"
              to="https://github.com/akshaykumar401"
              className="hover:text-[#00b8b8] hover:-translate-y-1 transition-all duration-300"
            >
              <i className="ri-github-line"></i>
            </Link>
            <Link
              target="_blank"
              to="https://www.linkedin.com/in/akshay-kumar-2512b529a"
              className="hover:text-[#00b8b8] hover:-translate-y-1 transition-all duration-300"
            >
              <i className="ri-linkedin-fill"></i>
            </Link>
            <Link
              target="_blank"
              to="mailto:akshaykumar835103@gmail.com"
              className="hover:text-[#00b8b8] hover:-translate-y-1 transition-all duration-300"
            >
              <i className="ri-mail-line"></i>
            </Link>
          </div>
        </div>
      </section>
      <div className="flex justify-center pb-6">
        <hr className="w-[80%] border-black/5" />
      </div>
      {/* Section for Footer Copyright */}
      <section
        ref={footerCopyrightRef}
        className="w-full flex flex-col items-center justify-center pb-6"
      >
        <p className="text-xs text-zinc-400 font-mono tracking-widest uppercase">
          &copy; 2025 Akshay Kumar. All rights reserved.
        </p>
      </section>
    </div>
  );
};

export default Footer;
