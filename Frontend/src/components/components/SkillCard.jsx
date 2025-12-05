import SkillNameDisplay from "./SkillNameDisplay";

const SkillCard = ({ heading, skills }) => {
  return (
    <div className="bg-neutral-800/10 backdrop-blur-sm shadow-2xl p-4 rounded-xl hover:scale-120 hover:z-50 duration-400 w-96 h-108 flex-shrink-0">
      <h3 className="text-2xl text-center font-['Delius Unicase'] font-light mt-8">
        { heading }
      </h3>
      {/* Additional content can be added here */}
      <div className="w-80 h-60 mx-auto p-4 flex flex-wrap gap-2 rounded-lg">
        {skills.map((skill, index) => (
          <SkillNameDisplay key={index} imageURL={skill.imageURL} imageAlt={skill.imageAlt} skillName={skill.skillName}/>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;
