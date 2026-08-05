const SkillNameDisplay = ({ imageURL, imageAlt, skillName }) => {
  return (
    <div className="w-auto px-3 py-2 border border-black/10 bg-[#fafafa] flex items-center gap-2 hover:bg-[#00b8b8]/5 hover:border-[#00b8b8]/40 transition-all duration-300 group cursor-default shadow-sm">
      <img src={ imageURL } alt={ imageAlt } className="w-4 h-4 grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100" />
      <h3 className="text-[10px] font-mono font-bold text-zinc-600 group-hover:text-black transition-colors duration-300 uppercase tracking-widest">{skillName}</h3>
    </div>
  );
};

export default SkillNameDisplay;
