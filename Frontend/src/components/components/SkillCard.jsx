import SkillNameDisplay from "./SkillNameDisplay";

const SkillCard = ({ heading, skills }) => {
  return (
    <div className="bg-white border border-black/5 p-8 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 w-full h-full flex flex-col group relative">
      <h3 className="text-sm font-mono font-bold mb-8 text-black tracking-widest uppercase">
        { heading }
      </h3>
      <div className="w-full h-full flex flex-wrap justify-start content-start gap-3 relative z-10">
        {skills.map((skill, index) => (
          <SkillNameDisplay key={index} imageURL={skill.imageURL} imageAlt={skill.imageAlt} skillName={skill.skillName}/>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;
