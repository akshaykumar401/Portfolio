import { useRef, useEffect } from "react";
import gsap from "gsap";

const About = () => {
  const aboutRef = useRef();
  const aboutHeaderRef = useRef();
  const aboutParaRef = useRef();

  useEffect(() => {
    gsap.from(aboutHeaderRef.current, {
      opacity: 0,
      duration: 2,
      backgroundColor: "transparent",
      x: 500,
      scrollTrigger: {
        trigger: aboutRef.current,
        scroller: "body",
        start: "top 70%",
        end: "top 20%",
      },
    })
    gsap.from(aboutParaRef.current, {
      opacity: 0,
      duration: 2,
      backgroundColor: "transparent",
      x: -500,
      scrollTrigger: {
        trigger: aboutRef.current,
        scroller: "body",
        start: "top 60%",
        end: "top 20%",
      },
    });
  }, []);

  return (
    <section
      id="about"
      ref={aboutRef}
      className="flex bg-neutral-50 w-full h-auto flex-col items-center justify-center"
    >
      <h2 ref={aboutHeaderRef} className="text-4xl text-center mb-8 font-['Pacifico'] font-light">About</h2>

      <div className="max-w-4xl px-6 pb-12 text-lg text-center sm:text-left">
        <p ref={aboutParaRef}>
          I'm someone who loves creating, learning, and exploring new ideas. I enjoy working on projects that let me mix creativity with curiosity, and I’m always looking for ways to grow and improve. Whether I’m experimenting with something new or refining my skills, I try to bring positivity, openness, and genuine enthusiasm into everything I do. I love connecting with people, sharing ideas, and building things that feel meaningful—and I’m excited to keep learning and creating along the way.
        </p>
      </div>
    </section>
  );
};

export default About;
