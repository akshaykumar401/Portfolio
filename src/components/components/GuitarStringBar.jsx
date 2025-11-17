import React, { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";

const GuitarStringBar = () => {
  const svgRef = useRef(null);

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Function to change the position of the SVG path based on mouse movement
  const changePosition = (dets) => {
    let finalPath = "";
    if (windowWidth > 1200) {
      finalPath = `M 300 100 Q ${dets.clientX} ${dets.clientY} 900 100`;
    } else if (windowWidth <= 1200 && windowWidth > 900) {
      finalPath = `M 300 100 Q ${dets.clientX} ${dets.clientY}  900 100`;
    } else if (windowWidth <= 900 && windowWidth > 600) {
      finalPath = `M 150 100 Q ${dets.clientX} ${dets.clientY} 450 100`;
    } else if (windowWidth <= 600 && windowWidth > 300) {
      finalPath = `M 75 100 Q ${dets.clientX} ${dets.clientY} 225 100`;
    } else {
      finalPath = `M 25 100 Q ${dets.clientX} ${dets.clientY} 75 100`;
    }
    gsap.to(svgRef.current, {
      attr: {
        d: finalPath,
      },
      duration: 0.2,
      ease: "power3.out",
    });
  };

  // Function to Reset the SVG path to its original position
  const resetPosition = () => {
    let initialPath = "";
    if (windowWidth > 1200) {
      initialPath = "M 300 100 Q 600 100 900 100";
    } else if (windowWidth <= 1200 && windowWidth > 900) {
      initialPath = "M 225 100 Q 450 100 675 100";
    } else if (windowWidth <= 900 && windowWidth > 600) {
      initialPath = "M 150 100 Q 300 100 450 100";
    } else if (windowWidth <= 600 && windowWidth > 300) {
      initialPath = "M 75 100 Q 150 100 225 100";
    } else {
      initialPath = "M 25 100 Q 50 100 75 100";
    }
    gsap.to(svgRef.current , {
    attr: {
      d: initialPath,
    },
    duration: 1.5,
    ease: "elastic.out(1,0.1)",
  })
  }

  return (
    <div
      className="h-[200px] w-[100%] flex justify-center items-center bg-slate-50 relative"
      onMouseMove={changePosition}
      onMouseLeave={resetPosition}
    >
      {windowWidth > 1200 && (
        <svg
          width="1200"
          height="200"
          className="w-80% flex justify-center items-center"
        >
          <path
            ref={svgRef}
            d="M 300 100 Q 600 100 900 100"
            stroke="orange"
            strokeWidth="2.5"
            fill="transparent"
          />
        </svg>
      )}
      {windowWidth <= 1200 && windowWidth > 900 && (
        <svg
          width="900"
          height="200"
          className="w-80% flex justify-center items-center"
        >
          <path
            ref={svgRef}
            d="M 225 100 Q 450 100 675 100"
            stroke="orange"
            strokeWidth="2.5"
            fill="transparent"
          />
        </svg>
      )}
      {windowWidth <= 900 && windowWidth > 600 && (
        <svg
          width="600"
          height="200"
          className="w-80% flex justify-center items-center"
        >
          <path
            ref={svgRef}
            d="M 150 100 Q 300 100 450 100"
            stroke="orange"
            strokeWidth="2.5"
            fill="transparent"
          />
        </svg>
      )}
      {windowWidth <= 600 && windowWidth > 300 && (
        <svg
          width="300"
          height="200"
          className="w-80% flex justify-center items-center"
        >
          <path
            ref={svgRef}
            d="M 75 100 Q 150 100 225 100"
            stroke="orange"
            strokeWidth="2.5"
            fill="transparent"
          />
        </svg>
      )}
      {windowWidth <= 300 && (
        <svg
          width="100"
          height="200"
          className="w-80% flex justify-center items-center"
        >
          <path
            ref={svgRef}
            d="M 25 100 Q 50 100 75 100"
            stroke="orange"
            strokeWidth="2.5"
            fill="transparent"
          />
        </svg>
      )}
    </div>
  );
};

export default GuitarStringBar;
