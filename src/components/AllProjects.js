import { useNavigate } from "react-router-dom";
import Container from "./Container";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import projectsData from "../data/projects.json";
import { useState } from "react";

function AllProjects() {
    const navigate = useNavigate();
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <Container>
            <div className="mx-auto w-full max-w-[1180px] py-16" data-reveal style={{ "--reveal-delay": "120ms" }}>
                <div className="mb-12 flex items-end justify-between gap-4 border-b border-black/10 pb-5 max-[600px]:items-start">
                    <div>
                        <p className="mb-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-orange">Archive / All work</p>
                        <h1 className="m-0 text-4xl font-bold tracking-tight text-black sm:text-5xl">Every project I've worked on<span className="text-orange">.</span></h1>
                    </div>
                    <button className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/12 bg-bg/70 px-4 py-2.5 text-sm font-semibold text-black shadow-[0_4px_14px_rgba(26,28,35,0.06)] transition duration-220 ease-portfolio hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-bg hover:shadow-[0_10px_24px_rgba(254,119,67,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/45 focus-visible:ring-offset-2" onClick={() => navigate(-1)}>
                        <span>←</span> Back
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-2 max-[767px]:grid-cols-1">
                    {projectsData.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onClick={setSelectedProject}
                            spotlight={false}
                            revealDelayMs={160 + index * 50}
                        />
                    ))}
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </Container>
    );
}

export default AllProjects;
