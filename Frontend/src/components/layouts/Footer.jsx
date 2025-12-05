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
    <div ref={footerRef} className="w-full h-auto bg-slate-900 text-white shadow-2xl">
      {/* Section for Footer Content */}
      <section
        ref={footerContentRef}
        className="w-full h-5/6 flex md:flex-row flex-col items-center gap-6 md:gap-0 mb-4 md:items-start pt-4 justify-around"
      >
        <div className="w-[80%] md:w-1/4 flex flex-col items-center gap-2">
          <h2 className="text-2xl font-bold">Akshay Kumar</h2>
          <p>
            Show casing my skills and projects through a personal portfolio
            website and impactful digital presence.
          </p>
        </div>
        <div className="w-[80%] md:w-1/4 flex flex-col items-center gap-2">
          <h3 className="text-2xl font-bold">Quick Links</h3>
          <div>
            <ul className="flex flex-col gap-0.5">
              <li>
                <button
                  onClick={() => handleNavigation("hero")}
                  className="cursor-pointer text-lg"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("about")}
                  className="cursor-pointer text-lg"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("skill")}
                  className="cursor-pointer text-lg"
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("project")}
                  className="cursor-pointer text-lg"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation("contect")}
                  className="cursor-pointer text-lg"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-[80%] md:w-1/4 flex flex-col items-center gap-2">
          <h3 className="text-2xl font-bold">Connect</h3>
          <div className="flex gap-4 text-2xl">
            <Link
              target="_blank"
              to="https://github.com/akshaykumar401"
              className="hover:text-gray-300 hover:scale-150 duration-200"
            >
              <i className="ri-github-line"></i>
            </Link>
            <Link
              target="_blank"
              to="https://www.linkedin.com/in/akshay-kumar-2512b529a"
              className="hover:text-gray-300 hover:scale-150 duration-200"
            >
              <i className="ri-linkedin-fill"></i>
            </Link>
            <Link
              target="_blank"
              to="mailto:akshaykumar835103@gmail.com"
              className="hover:text-gray-300 hover:scale-150 duration-200"
            >
              <i className="ri-mail-line"></i>
            </Link>
          </div>
        </div>
      </section>
      {/* Section for Footer Divider */}
      <div className="flex justify-center pb-2">
        <hr className="w-[60%]" />
      </div>
      {/* Section for Footer Copyright */}
      <section
        ref={footerCopyrightRef}
        className="w-full h-1/8 flex flex-col items-center justify-center pb-2"
      >
        <p className="text-sm">
          &copy; 2025 Akshay Kumar. All rights reserved.
        </p>
      </section>
    </div>
  );
};

export default Footer;
