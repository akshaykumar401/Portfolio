import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const isVisible = useRef(false);
  const location = useLocation();

  useEffect(() => {
    // Check if the device is touch-capable
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;

    // Disabling the custom cursor in resume page 
    if (location.pathname === "/resume") {
      document.body.classList.remove("has-custom-cursor");
      gsap.to([cursor, follower], { opacity: 0, duration: 0.3 });
      isVisible.current = false;
      return;
    }

    document.body.classList.add("has-custom-cursor");

    // Physically place the cursors far off-screen initially so they are completely out of view!
    gsap.set([cursor, follower], { x: -100, y: -100, opacity: 0 });

    const xToCursor = gsap.quickTo(cursor, "x", { duration: 0, ease: "none" });
    const yToCursor = gsap.quickTo(cursor, "y", { duration: 0, ease: "none" });
    
    const xToFollower = gsap.quickTo(follower, "x", { duration: 0.4, ease: "power3.out" });
    const yToFollower = gsap.quickTo(follower, "y", { duration: 0.4, ease: "power3.out" });

    const onMouseMove = (e) => {
      // Reveal seamlessly on the exact coordinate
      if (!isVisible.current) {
        gsap.to([cursor, follower], { opacity: 1, duration: 0.3 });
        isVisible.current = true;
      }
      
      xToCursor(e.clientX);
      yToCursor(e.clientY);
      xToFollower(e.clientX);
      yToFollower(e.clientY);
    };

    const handleMouseOver = (e) => {
      if (!isVisible.current) return;

      const target = e.target.closest("a, button, input, textarea, .hover-target");
      if (target) {
        gsap.to(follower, { scale: 1.5, opacity: 0.5, duration: 0.3, overwrite: "auto" });
        gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3, overwrite: "auto" });
      } else {
        gsap.to(follower, { scale: 1, opacity: 1, duration: 0.3, overwrite: "auto" });
        gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3, overwrite: "auto" });
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [location.pathname]);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full pointer-events-none z-[99999] mix-blend-difference -ml-1.5 -mt-1.5 hidden md:block opacity-0"
        style={{ willChange: "transform" }}
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-10 h-10 border border-white/60 rounded-full pointer-events-none z-[99998] mix-blend-difference -ml-5 -mt-5 hidden md:block opacity-0"
        style={{ willChange: "transform" }}
      />
    </>
  );
};

export default CustomCursor;
