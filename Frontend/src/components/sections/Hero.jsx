import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

const Hero = () => {
  const heroRef = useRef(null);
  const devSkillDisplayRef = useRef(null);

  const h2HeadingRef = useRef(null);
  const h3HeadingRef = useRef(null);
  const paraRef = useRef(null);
  const buttonRef = useRef(null);
  const imgRef = useRef(null);

  const [_, setCount] = useState(0);
  const [displayedSkill, setDisplayedSkill] = useState("");

  const devSkills = [
    "Python Developer",
    "Web Developer",
    "MERN Stack Developer",
    "GSAP Animation",
    "DataBase Management",
    "Flask Developer",
    "JavaScript Developer",
    "React Developer",
  ];

  const setSkillByIndex = (idx) => {
    const clusteredText = devSkills[idx]
      .split("")
      .map((ch) => `<span class="devSkillChar">${ch}</span>`)
      .join("");
    setDisplayedSkill(clusteredText);
  };

  useEffect(() => {
    setSkillByIndex(0);

    // ensure heroRef.current is an object to store ticker
    heroRef.current = heroRef.current || {};

    // start ticker
    heroRef.current.skillTicker = setInterval(() => {
      setCount((prev) => {
        const next = prev < devSkills.length - 1 ? prev + 1 : 0;
        setSkillByIndex(next);
        return next;
      });
    }, 5000);

    // cleanup on unmount
    return () => {
      if (heroRef.current?.skillTicker) {
        clearInterval(heroRef.current.skillTicker);
        heroRef.current.skillTicker = null;
      }
    };
  }, []);

  // GSAP Animation Code...
  useEffect(() => {
    let herotl = gsap.timeline();

    if (window.innerWidth <= 768) {
      herotl.from(imgRef.current, {
        y: -200,
        opacity: 0,
        duration: 0.7,
        delay: 1,
        ease: "power3.out",
      });
      herotl.from(
        [
          h2HeadingRef.current,
          h3HeadingRef.current,
          paraRef.current,
          buttonRef.current,
        ],
        {
          y: -200,
          opacity: 0,
          duration: 0.7,
          ease: "back.out(1.7)",
          stagger: 0.2,
        }
      );
    } else {
      herotl.from(
        [
          h2HeadingRef.current,
          h3HeadingRef.current,
          paraRef.current,
          buttonRef.current,
        ],
        {
          y: -200,
          opacity: 0,
          duration: 0.7,
          delay: 1,
          ease: "back.out(1.7)",
          stagger: 0.2,
        }
      );
      herotl.from(imgRef.current, {
        x: 200,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });
    }
  }, []);

  // animate characters whenever displayedSkill changes
  useEffect(() => {
    if (!displayedSkill) return;
    gsap.from(".devSkillChar", {
      y: 70,
      opacity: 0,
      duration: 0.2,
      stagger: 0.02,
      ease: "power3.out",
    });
  }, [displayedSkill]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="flex mt-16 md:mt-16 bg-neutral-50 w-full h-auto pb-12 flex-col-reverse md:flex-row items-center justify-center"
    >
      <div className="text-center px-4 h-2/4 md:w-2/4">
        <h2 ref={h2HeadingRef} className="text-5xl font-semibold">
          Hi, I'm
          <br />
          <span className="text-blue-600">Akshay Kumar</span>
        </h2>
        <h3 ref={h3HeadingRef} className="text-3xl font-medium mb-4">
          I am a{" "}
          <span ref={devSkillDisplayRef} className="text-blue-600">
            {displayedSkill && (
              <span dangerouslySetInnerHTML={{ __html: displayedSkill }} />
            )}
          </span>
        </h3>
        <p ref={paraRef} className="text-lg mb-8">
          I'm a software developer dedicated to building clean, efficient, and
          intuitive digital products. I love turning complex problems into
          elegant solutions through thoughtful code and modern technologies.
        </p>
        <Link
          ref={buttonRef}
          to="/resume"
          className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 uppercase"
        >
          Download Resume
        </Link>
      </div>
      {/* Image div */}
      <div className="h-2/4 md:w-2/4">
        <img
          ref={imgRef}
          src="https://imgs.search.brave.com/-IRpD_Q_-0MUfxh7e1z7GKZU7tRAo4gYbpZz4Ei7Yuo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTI3/NjU1NTk5L3ZlY3Rv/ci9zYW50YS1oYXBw/eS1zZWxmaWUuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPWtu/d014X3JsNkxlVHd1/aldza0pHdjZnNHNy/c0ZJdV95blItNkFK/M2dvUTQ9"
          alt="Hero"
          className="h-100 w-100 md:w-156 md:h-156 object-contain"
        />
      </div>
    </section>
  );
};

export default Hero;
