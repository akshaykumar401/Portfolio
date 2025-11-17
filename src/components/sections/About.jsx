import React, { useRef } from "react";

const About = () => {
  const aboutRef = useRef();

  return (
    <section
      id="about"
      ref={aboutRef}
      className="min-h-screen flex bg-neutral-50"
    >
      About
    </section>
  );
};

export default About;
