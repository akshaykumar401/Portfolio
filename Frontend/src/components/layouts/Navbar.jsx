import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "remixicon/fonts/remixicon.css";
import useScrollToSection from "../../hooks/useScrollToSection";

const Navbar = () => {
  const lastScrollY = useRef(0);
  
  const navbarRef = useRef(null);
  const headingRef = useRef(null);

  // Refs for Mobile Navbar
  const moreButton = useRef(null);
  const mobileNavbarRef = useRef(null);
  const mobileNavbarTl = useRef(null);

  const scrollToSection = useScrollToSection();

  // Toggle Mobile Navbar
  const openMobileNavbar = () => {
    mobileNavbarTl.current.play();
  };
  const closeMobileNavbar = () => {
    mobileNavbarTl.current.reverse();
  };

  // GSAP Initial Animation
  useEffect(() => {
    let navbartl = gsap.timeline();

    navbartl.from(navbarRef.current, {
      y: -100,
      opacity: 0,
      duration: 0.7,
      delay: 0.2,
      ease: "power3.out",
    });
    navbartl.from(headingRef.current, {
      y: -50,
      opacity: 0,
      duration: 0.5,
    });

    if (window.innerWidth > 1024) {
      navbartl.from(".desktopButton", {
        y: -50,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
      });
    } else {
      navbartl.from(moreButton.current, {
        y: -50,
        opacity: 0,
        duration: 0.5,
      });
    }

    gsap.set(mobileNavbarRef.current, {
      right: "-100%",
    });

    // Mobile Navbar Animation setup
    mobileNavbarTl.current = gsap
      .timeline()
      .to(moreButton.current, {
        opacity: 0,
        duration: 0.2
      })
      .to(mobileNavbarRef.current, {
        right: 0,
        duration: 0.5,
        ease: "power3.out"
      })
      .from(".mobileButton", {
        opacity: 0,
        x: 50,
        duration: 0.4,
        stagger: 0.1,
      })
      .pause();
  }, []);

  // Handling Scroll Navigation
  const handleNavigation = (page) => {
    scrollToSection(page);
    closeMobileNavbar();
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 50) {
        gsap.to(navbarRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling down
        gsap.to(navbarRef.current, {
          y: -100,
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        // Scrolling up
        gsap.to(navbarRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      ref={navbarRef}
      className="w-full fixed top-0 h-20 px-6 md:px-12 flex items-center justify-between z-[100] glass border-b border-black/5 transition-colors duration-300"
    >
      <h1
        ref={headingRef}
        className="text-2xl font-bold text-black font-heading tracking-tight uppercase"
      >
        <span className="text-[#00b8b8]">Akshay</span> Kumar
      </h1>

      {/* for desktop only */}
      <nav className="gap-8 lg:flex hidden h-full items-center">
        {["hero", "about", "skill", "project", "contect"].map((section) => (
          <div key={section} className="desktopButton h-full flex items-center">
            <button
              onClick={() => handleNavigation(section)}
              className="text-zinc-600 hover:text-[#00b8b8] capitalize duration-300 transition-colors cursor-pointer text-sm font-mono font-bold tracking-widest relative group"
            >
              {section === "contect" ? "Contact" : section === "hero" ? "Home" : section}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00b8b8] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </div>
        ))}
      </nav>

      {/* for mobile only */}
      <button
        className="lg:hidden text-2xl cursor-pointer rounded-full text-black hover:text-[#00b8b8] transition-colors h-10 w-10 flex items-center justify-center bg-black/5 border border-black/10"
        ref={moreButton}
        onClick={openMobileNavbar}
      >
        <i className="ri-menu-3-line"></i>
      </button>

      <nav
        ref={mobileNavbarRef}
        className="lg:hidden flex bg-white/95 backdrop-blur-2xl border-l border-black/10 h-screen fixed w-[70%] sm:w-[50%] right-0 top-0 px-8 flex-col items-start justify-center gap-10 shadow-2xl z-[101]"
      >
        {["hero", "about", "skill", "project", "contect"].map((section) => (
          <div key={section} className="w-full mobileButton">
            <button
              onClick={() => handleNavigation(section)}
              className="text-black hover:text-[#00b8b8] capitalize transition-colors duration-300 cursor-pointer text-2xl font-mono font-bold tracking-widest text-left w-full"
            >
              {section === "contect" ? "Contact" : section === "hero" ? "Home" : section}
            </button>
          </div>
        ))}

        <button
          className="absolute top-6 right-6 text-2xl cursor-pointer rounded-full bg-black/5 hover:bg-black/10 text-black transition-colors border border-black/10 h-10 w-10 flex items-center justify-center mobileButton"
          onClick={closeMobileNavbar}
        >
          <i className="ri-close-line"></i>
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
