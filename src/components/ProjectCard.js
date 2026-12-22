function ProjectCard({ project, onClick, spotlight, revealDelayMs }) {
  const handleOpen = () => onClick(project);
  const tags = Array.isArray(project.topics) ? project.topics.slice(0, 2) : [];

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  };

  return (
    <div
      className={`group relative flex cursor-pointer overflow-hidden rounded-[1.5rem] border border-orange/10 bg-[#f0eee9] shadow-[0_10px_35px_rgba(26,28,35,0.06)] backdrop-blur transition duration-220 ease-portfolio hover:-translate-y-1 hover:border-orange/25 hover:shadow-[0_20px_55px_rgba(26,28,35,0.13)] focus-visible:outline-3 focus-visible:outline-orange-light focus-visible:outline-offset-4 ${spotlight ? "flex-col lg:min-h-[390px] lg:flex-row" : "min-h-[360px] flex-col"}`}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      data-reveal
      style={
        revealDelayMs != null ? { "--reveal-delay": `${revealDelayMs}ms` } : null
      }
    >
      <div className={`${spotlight ? "min-h-[260px] lg:min-h-full lg:w-[58%]" : "aspect-[16/10]"} flex-1 overflow-hidden`}>
        <img
          src={project.thumbnail}
          alt={project.title}
          className="block h-full w-full scale-100 object-cover transition duration-420 ease-portfolio group-hover:scale-[1.03] group-hover:saturate-[1.04] group-hover:contrast-[1.02]"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={`${spotlight ? "bg-black text-bg lg:w-[42%]" : "bg-[#f0eee9] text-black"} relative flex flex-1 flex-col justify-between gap-5 p-6 before:absolute before:left-6 before:top-0 before:h-1 before:w-10 before:bg-orange sm:p-7`}>
        <div>
          <div className="mb-8 flex items-center justify-between gap-3">
            <span className={`${spotlight ? "text-orange/80" : "text-orange"} font-mono text-[0.65rem] font-semibold uppercase tracking-[0.22em]`}>{spotlight ? "Featured project" : "Project"}</span>
            <span className={`${spotlight ? "text-bg/45" : "text-black/35"} font-mono text-xs`}>0{project.id}</span>
          </div>
          <h3 className={`m-0 flex items-start gap-2 tracking-tight ${spotlight ? "text-3xl font-bold" : "text-xl font-semibold"}`}>
            <span>{project.title}</span>
            <svg
              className="mt-1 h-4 w-4 shrink-0 transition duration-220 ease-portfolio group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </h3>
          <p className={`${spotlight ? "text-bg/70" : "text-black/65"} mt-3 m-0 max-w-md text-[0.95rem] leading-6`}>{project.shortDescription}</p>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span className={`${spotlight ? "border-bg/20 text-bg/55" : "border-black/10 text-black/45"} rounded-full border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em]`} key={tag}>{tag}</span>
            ))}
          </div>
        )}
        <span className={`${spotlight ? "text-orange" : "text-black/55"} inline-flex items-center gap-2 text-sm font-semibold`}>View details <span className="transition duration-220 ease-portfolio group-hover:translate-x-1">→</span></span>
      </div>
    </div>
  );
}

export default ProjectCard;
