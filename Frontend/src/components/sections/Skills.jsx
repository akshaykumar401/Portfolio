import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SkillCard from "../components/SkillCard.jsx";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const skillRef = useRef();
  const skillHeaderRef = useRef();
  const skillConstantsRef = useRef();
  
  // (Full skills array maintained exactly as originally defined)
  const skills = [
    {
      heading: "Frontend",
      skill: [
        {
          skillName: "HTML",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/html-icon.png",
          imageAlt: "HTML Icon",
        },
        {
          skillName: "CSS",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/css-icon.png",
          imageAlt: "CSS Icon",
        },
        {
          skillName: "JS",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/javascript-programming-language-icon.png",
          imageAlt: "JS Icon",
        },
        {
          skillName: "React JS",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/react-js-icon.png",
          imageAlt: "React Icon",
        },
        {
          skillName: "Tailwind CSS",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/tailwind-css-icon.png",
          imageAlt: "Tailwind CSS Icon",
        },
        {
          skillName: "GSAP",
          imageURL:
            "https://imgs.search.brave.com/MzQfNXqNrqebAxDuHNYITWw7daEkuv-xPn4w4oKUWGs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzQ0LzIvZ3JlZW5z/b2NrLWdzYXAtaWNv/bi1sb2dvLXBuZ19z/ZWVrbG9nby00NDgx/MTAucG5n",
          imageAlt: "GSAP Icon",
        },
        {
          skillName: "Three JS",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/three-js-icon.png",
          imageAlt: "Three JS Icon",
        },
      ],
    },
    {
      heading: "Backend",
      skill: [
        {
          skillName: "JS",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/javascript-programming-language-icon.png",
          imageAlt: "JS Icon",
        },
        {
          skillName: "Node JS",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/node-js-icon.png",
          imageAlt: "Node JS Icon",
        },
        {
          skillName: "Express JS",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/express-js-icon.png",
          imageAlt: "Express JS Icon",
        },
        {
          skillName: "MongoDB",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/mongodb-icon.png",
          imageAlt: "MongoDB Icon",
        },
        {
          skillName: "MySql DB",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/mysql-icon.png",
          imageAlt: "MySql Icon",
        },
        {
          skillName: "Flask",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/flask-logo-icon.png",
          imageAlt: "Flask Icon",
        },
        {
          skillName: "PHP",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/php-programming-language-icon.png",
          imageAlt: "PHP Icon",
        },
      ],
    },
    {
      heading: "Tools & Platforms",
      skill: [
        {
          skillName: "Git",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/git-icon.png",
          imageAlt: "Git Icon",
        },
        {
          skillName: "GitHub",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/github-icon.png",
          imageAlt: "GitHub Icon",
        },
        {
          skillName: "VS Code",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/visual-studio-code-icon.png",
          imageAlt: "VS Code Icon",
        },
        {
          skillName: "PyCharm",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/pycharm-icon.png",
          imageAlt: "PyCharm Icon",
        },
        {
          skillName: "WebStorm",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/webstorm-ide-icon.png",
          imageAlt: "WebStorm Icon",
        },
        {
          skillName: "Postman",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/postman-icon.png",
          imageAlt: "Postman Icon",
        },
        {
          skillName: "VIM",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/vim-icon.png",
          imageAlt: "VIM Icon",
        },
      ],
    },
    {
      heading: "Languages",
      skill: [
        {
          skillName: "C",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/c-program-icon.png",
          imageAlt: "C Icon",
        },
        {
          skillName: "C++",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/c-plus-plus-programming-language-icon.png",
          imageAlt: "C++ Icon",
        },
        {
          skillName: "JS",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/javascript-programming-language-icon.png",
          imageAlt: "JS Icon",
        },
        {
          skillName: "HTML",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/html-icon.png",
          imageAlt: "HTML Icon",
        },
        {
          skillName: "Python",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/python-programming-language-icon.png",
          imageAlt: "Python Icon",
        },
        {
          skillName: "PHP",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/php-programming-language-icon.png",
          imageAlt: "PHP Icon",
        },
      ],
    },
    {
      heading: "Other Skills",
      skill: [
        {
          skillName: "Data Structure & Algorithms",
          imageURL:
            "https://imgs.search.brave.com/JBskUPD8xi42Fy2xO9uSkbqLkV5dknjJIcN3h9QUU2c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/aWNvbnMtcG5nLmZy/ZWVwaWsuY29tLzI1/Ni83MDg4LzcwODg2/MDAucG5nP3NlbXQ9/YWlzX3doaXRlX2xh/YmVs",
          imageAlt: "DSA  Icon",
        },
        {
          skillName: "Apllications Development",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/computers-mobile-hardware/smartphone-mobile-icon.png",
          imageAlt: "Applications Icon",
        },
      ],
    },
    {
      heading: "Soft Skills",
      skill: [
        {
          skillName: "Communication",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/education-school/pronounce-right-icon.png",
          imageAlt: "Communication Icon",
        },
        {
          skillName: "Collaboration & Teamwork",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/business-professional-services/handshake-color-icon.png",
          imageAlt: "Collaboration & Teamwork Icon",
        },
        {
          skillName: "Problem Solving",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/curiosity-icon.png",
          imageAlt: "Problem Solving Icon",
        },
        {
          skillName: "Time Management",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/business-professional-services/business-working-hours-icon.png",
          imageAlt: "Time Management Icon",
        },
        {
          skillName: "Adaptability",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/web-app-development/cross-platform-icon.png",
          imageAlt: "Adaptability Icon",
        },
        {
          skillName: "Critical Thinking",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/positive-thoughts-icon.png",
          imageAlt: "Critical Thinking Icon",
        },
      ],
    },
    {
      heading: "Hobbies",
      skill: [
        {
          skillName: "Coding side projects",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/web-app-development/software-engineer-icon.png",
          imageAlt: "CSP Icon",
        },
        {
          skillName: "Game development",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/web-app-development/game-development-icon.png",
          imageAlt: "Game development Icon",
        },
        {
          skillName: "Building websites",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/web-app-development/web-page-icon.png",
          imageAlt: "Building websites Icon",
        },
        {
          skillName: "Learning new languages",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/c-plus-plus-programming-language-icon.png",
          imageAlt: "Learning new languages Icon",
        },
        {
          skillName: "Robotics",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/internet-network-technology/robot-bot-icon.png",
          imageAlt: "Robotics Icon",
        },
      ],
    },
  ];

  useEffect(() => {
    gsap.from(skillHeaderRef.current, {
      opacity: 0,
      duration: 1,
      y: 50,
      scrollTrigger: {
        trigger: skillRef.current,
        start: "top 70%",
        end: "top 20%",
      },
    });
    
    gsap.to(skillConstantsRef.current, {
      x: () => -(skillConstantsRef.current.scrollWidth - window.innerWidth + 100),
      ease: "none",
      scrollTrigger: {
        trigger: skillRef.current,
        start: "top top",
        end: "+=2000",
        scrub: 1,
        pin: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      ref={skillRef}
      className="flex w-full h-screen flex-col items-center justify-center overflow-hidden relative z-10"
      id="skill"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <h2
        ref={skillHeaderRef}
        className="text-4xl md:text-5xl font-bold text-center mb-12 font-heading text-white"
      >
        <span className="gradient-text pb-2">My Skills</span>
      </h2>
      {/* Wrapper to align the scrolling track to the left instead of centering it */}
      <div className="w-full flex justify-start pl-6 md:pl-20">
        <div
          ref={skillConstantsRef}
          className="flex flex-row gap-8 h-auto items-center w-max"
        >
          {skills.map((skill, index) => (
            <div key={index} className="flex-shrink-0">
              <SkillCard heading={skill.heading} skills={skill.skill} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
