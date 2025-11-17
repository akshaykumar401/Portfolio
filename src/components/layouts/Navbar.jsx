import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "remixicon/fonts/remixicon.css";
import useScrollToSection from "../../hooks/useScrollToSection";

const Navbar = () => {
  const [lastScrollY, setLastScrollY] = useState(0);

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

  // GSAP Initial Animation....
  useEffect(() => {
    let navbartl = gsap.timeline();

    navbartl.from(navbarRef.current, {
      y: -100,
      opacity: 0,
      duration: 0.7,
      delay: 0.2,
      ease: "back.out(1.7)",
    });
    navbartl.from(headingRef.current, {
      y: -50,
      opacity: 0,
      duration: 0.5,
    });

    // Check is Screen is Greater Then 1024px
    if (window.innerWidth > 1024) {
      navbartl.from(".desktopButton", {
        y: -50,
        opacity: 0,
        duration: 0.5,
        stagger: 0.2,
      });
    } else {
      navbartl.from(moreButton.current, {
        y: -50,
        opacity: 0,
        duration: 0.5,
      });
    }

    gsap.to(mobileNavbarRef.current, {
      right: "-100%",
    });

    // Mobile Navbar Animation
    mobileNavbarTl.current = gsap
      .timeline()
      .to(moreButton.current, {
        opacity: 0,
      })
      .to(mobileNavbarRef.current, {
        right: 0,
        duration: 0.5,
      })
      .from(".mobileButton", {
        opacity: 0,
        x: 100,
        duration: 0.5,
        stagger: 0.2,
      })
      .pause();
  }, []);

  // Handling Scroll Navigation...
  const handleNavigation = (page) => {
    scrollToSection(page);
    closeMobileNavbar()
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if ( currentScrollY < 50 ) {
        // Hello
        // 𐔌՞ ܸ.ˬ.ܸ՞𐦯
      } else if (currentScrollY > lastScrollY) {
        gsap.to(navbarRef.current, {
          y: -100,
          opacity: 0,
          duration: 0.7,
          ease: "back.out(1.7)",
        });
      } else {
        gsap.to(navbarRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(1.7)",
        });
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div
      ref={navbarRef}
      className="w-full fixed top-0 bg-slate-50 h-16 px-12 flex items-center justify-between z-50 shadow-2xl"
    >
      <h1
        ref={headingRef}
        className="text-2xl font-bold text-black"
      >
        Akshay Kumar
      </h1>

      {/* for desktop only */}
      <nav className="gap-12 lg:flex hidden">
        <div className="w-auto px-4 py-2 flex items-center justify-center desktopButton">
          <button
            onClick={() => handleNavigation("hero")}
            className="text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-lg"
          >
            Home
          </button>
        </div>
        <div className="w-auto px-4 py-2 flex items-center justify-center desktopButton">
          <button
            onClick={() => handleNavigation("about")}
            className="text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-lg"
          >
            About
          </button>
        </div>
        <div className="w-auto px-4 py-2 flex items-center justify-center desktopButton">
          <button
            onClick={() => handleNavigation("skill")}
            className="text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-lg"
          >
            Skills
          </button>
        </div>
        <div className="w-auto px-4 py-2 flex items-center justify-center desktopButton">
          <button
            onClick={() => handleNavigation("project")}
            className="text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-lg"
          >
            Projects
          </button>
        </div>
        <div className="w-auto px-4 py-2 flex items-center justify-center desktopButton">
          <button
            onClick={() => handleNavigation("contect")}
            className="text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-lg"
          >
            Contact
          </button>
        </div>
      </nav>

      {/* for mobile only */}
      <button
        className="lg:hidden text-3xl cursor-pointer rounded-full text-black h-12 w-12"
        ref={moreButton}
        onClick={openMobileNavbar}
      >
        <i className="ri-menu-3-line"></i>
      </button>

      <nav
        ref={mobileNavbarRef}
        className="lg:hidden flex bg-white/10 backdrop-blur-sm h-screen fixed w-[50%] sm:w-[40%] right-0 top-0 px-16 flex-col items-center justify-center gap-12 backdrop-blur-5xl shadow-lg"
      >
        <div className="w-auto px-4 py-2 flex items-center justify-center z-50 mobileButton">
          <button
            onClick={() => handleNavigation("hero")}
            className={`text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-4xl`}
          >
            Home
          </button>
        </div>
        <div className="w-auto px-4 py-2 flex items-center justify-center mobileButton">
          <button
            onClick={() => handleNavigation("about")}
            className="text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-4xl"
          >
            About
          </button>
        </div>
        <div className="w-auto px-4 py-2 flex items-center justify-center mobileButton">
          <button
            onClick={() => handleNavigation("skill")}
            className="text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-4xl"
          >
            Skills
          </button>
        </div>
        <div className="w-auto px-4 py-2 flex items-center justify-center mobileButton">
          <button
            onClick={() => handleNavigation("project")}
            className="text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-4xl"
          >
            Projects
          </button>
        </div>
        <div className="w-auto px-4 py-2 flex items-center justify-center mobileButton">
          <button
            onClick={() => handleNavigation("contect")}
            className="text-black hover:text-yellow-500 duration-200 cursor-pointer w-full h-full text-4xl"
          >
            Contact
          </button>
        </div>

        <button
          className="absolute top-4 right-4 text-3xl cursor-pointer rounded-full bg-slate-200 text-black h-12 w-12 mobileButton"
          onClick={closeMobileNavbar}
        >
          <i className="ri-close-line"></i>
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
