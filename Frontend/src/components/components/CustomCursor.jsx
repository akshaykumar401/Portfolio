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

    const xToCursor = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3.out" });
    const yToCursor = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3.out" });
    
    const xToFollower = gsap.quickTo(follower, "x", { duration: 0.6, ease: "power3.out" });
    const yToFollower = gsap.quickTo(follower, "y", { duration: 0.6, ease: "power3.out" });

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
        gsap.to(follower, { 
          scale: 1.5, 
          backgroundColor: "rgba(0, 184, 184, 0.08)", 
          borderColor: "rgba(0, 184, 184, 0.8)",
          duration: 0.4, 
          ease: "back.out(1.5)",
          overwrite: "auto" 
        });
        gsap.to(cursor, { scale: 0.3, opacity: 0.5, duration: 0.3, overwrite: "auto" });
      } else {
        gsap.to(follower, { 
          scale: 1, 
          backgroundColor: "transparent", 
          borderColor: "rgba(0, 184, 184, 0.4)", 
          duration: 0.4, 
          ease: "power3.out",
          overwrite: "auto" 
        });
        gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3, overwrite: "auto" });
      }
    };

    const handleMouseDown = () => {
      if (!isVisible.current) return;
      gsap.to(follower, { scale: 0.8, duration: 0.15, overwrite: "auto" });
      gsap.to(cursor, { scale: 0.5, duration: 0.15, overwrite: "auto" });
    };

    const handleMouseUp = (e) => {
      if (!isVisible.current) return;
      const target = e.target.closest("a, button, input, textarea, .hover-target");
      if (target) {
        gsap.to(follower, { scale: 1.5, duration: 0.4, ease: "back.out(1.5)", overwrite: "auto" });
        gsap.to(cursor, { scale: 0.3, duration: 0.3, overwrite: "auto" });
      } else {
        gsap.to(follower, { scale: 1, duration: 0.4, ease: "back.out(1.5)", overwrite: "auto" });
        gsap.to(cursor, { scale: 1, duration: 0.3, overwrite: "auto" });
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [location.pathname]);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-[#00b8b8] rounded-full pointer-events-none z-[99999] -ml-[5px] -mt-[5px] hidden md:block opacity-0 shadow-[0_0_8px_rgba(0,184,184,0.8)]"
        style={{ willChange: "transform" }}
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-12 h-12 border-[1.5px] border-[#00b8b8]/40 rounded-full pointer-events-none z-[99998] -ml-6 -mt-6 hidden md:block opacity-0 backdrop-blur-[1px]"
        style={{ willChange: "transform", transition: "background-color 0.3s ease, border-color 0.3s ease" }}
      />
    </>
  );
};

export default CustomCursor;
