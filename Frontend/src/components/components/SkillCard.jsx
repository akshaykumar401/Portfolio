import SkillNameDisplay from "./SkillNameDisplay";

const SkillCard = ({ heading, skills }) => {
  return (
    <div className="bg-neutral-800/20 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/5 p-4 rounded-2xl hover:scale-110 md:hover:scale-120 transition-transform hover:z-50 duration-300 w-[80vw] sm:w-[20rem] md:w-96 min-h-[26rem] flex flex-col flex-shrink-0">
      <h3 className="text-2xl text-center font-heading font-bold mt-4 text-white">
        { heading }
      </h3>
      {/* Additional content can be added here */}
      <div className="w-full h-full mt-6 mx-auto flex flex-wrap justify-center gap-3 rounded-lg flex-grow">
        {skills.map((skill, index) => (
          <SkillNameDisplay key={index} imageURL={skill.imageURL} imageAlt={skill.imageAlt} skillName={skill.skillName}/>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;
