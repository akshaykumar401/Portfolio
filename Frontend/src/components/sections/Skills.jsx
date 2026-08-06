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
          skillName: "JavaScript",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/javascript-programming-language-icon.png",
          imageAlt: "JavaScript Icon",
        },
        {
          skillName: "TypeScript",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/typescript-programming-language-icon.png",
          imageAlt: "TypeScript Icon",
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
          skillName: "JavaScript",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/javascript-programming-language-icon.png",
          imageAlt: "JavaScript Icon",
        },
        {
          skillName: "TypeScript",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/typescript-programming-language-icon.png",
          imageAlt: "TypeScript Icon",
        },
        {
          skillName: "React",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/react-js-icon.png",
          imageAlt: "React Icon",
        },
        {
          skillName: "Django",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/django-icon.png",
          imageAlt: "Django Icon",
        },
        {
          skillName: "React Native",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/react-native-app-icon.png",
          imageAlt: "React Native Icon",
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
          skillName: "JavaScript",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/javascript-programming-language-icon.png",
          imageAlt: "JavaScript Icon",
        },
        {
          skillName: "TypeScript",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/typescript-programming-language-icon.png",
          imageAlt: "TypeScript Icon",
        },
        {
          skillName: "Node",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/node-js-icon.png",
          imageAlt: "Node JS Icon",
        },
        {
          skillName: "Express",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/express-js-icon.png",
          imageAlt: "Express Icon",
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
          skillName: "Django",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/django-icon.png",
          imageAlt: "Django Icon",
        },
        {
          skillName: "Django Rest Framework",
          imageURL:
            "https://gaussian37.github.io/assets/img/python/rest/rest.png",
          imageAlt: "Django Rest Framework Icon",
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
      heading: "Artificial Intelligence",
      skill: [
        {
          skillName: "Artificial Intelligence",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/file-and-folder-type/ai-file-icon.png",
          imageAlt: "Artificial Intelligence Icon",
        },
        {
          skillName: "Machine Learning",
          imageURL:
            "https://uxwing.com/wp-content/themes/uxwing/download/internet-network-technology/tech-icon.png",
          imageAlt: "Machine Learning Icon",
        },
        {
          skillName: "LLM",
          imageURL:
            "https://static.vecteezy.com/system/resources/previews/078/692/371/non_2x/llm-brain-network-line-icon-large-language-model-outline-vector.jpg",
          imageAlt: "LLM Icon",
        },
        {
          skillName: "RAG",
          imageURL:
            "https://alhena.ai/blog/content/images/2025/05/ChatGPTImageMay4202511_13_21AM-ezgif.com-png-to-webp-converter.webp",
          imageAlt: "RAG Icon",
        },
        {
          skillName: "Agentic AI",
          imageURL:
            "https://cdn3d.iconscout.com/3d/premium/thumb/ai-agency-core-3d-icon-png-download-12002312.png",
          imageAlt: "Agentic AI Icon",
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
          skillName: "Antigravity",
          imageURL:
            "https://antigravity.google/assets/image/brand/antigravity-icon__full-color.png",
          imageAlt: "Antigravity Icon",
        },
        {
          skillName: "Anaconda",
          imageURL:
            "https://avatars.githubusercontent.com/u/497012?v=4",
          imageAlt: "Anaconda Icon",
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
    let ctx = gsap.context(() => {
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

      // Animate cards fading in
      gsap.from(skillConstantsRef.current.children, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: skillRef.current,
          start: "top 60%",
        },
      });
    }, skillRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={skillRef}
      className="flex w-full min-h-screen flex-col items-center justify-start py-20 relative z-10"
      id="skill"
    >
      <div className="w-full max-w-6xl mx-auto px-6">
        <h2
          ref={skillHeaderRef}
          className="text-xl md:text-2xl font-mono font-bold text-black uppercase tracking-widest mb-16 flex items-center"
        >
          <span className="text-[#00b8b8] mr-3">/</span> OUR STACK
        </h2>
        <div
          ref={skillConstantsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full"
        >
          {skills.map((skill, index) => (
            <div key={index} className="w-full">
              <SkillCard heading={skill.heading} skills={skill.skill} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
