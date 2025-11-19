const SkillNameDisplay = ({ imageURL, imageAlt, skillName }) => {
  return (
    <div className="w-auto px-4 h-12 rounded-2xl bg-white/30 flex items-center gap-2 shadow-xl">
      <img src={ imageURL } alt={ imageAlt } className="w-8 h-8" />
      <h3 className="text-xl text-center">{skillName}</h3>
    </div>
  );
};

export default SkillNameDisplay;
