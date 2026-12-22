import { useState } from "react";
import Container from "./Container";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import projectsData from "../data/projects.json";
import { Link } from "react-router-dom";

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);

    const MAIN_PROJECTS_MAX = 7;

    const mainProjects = projectsData.filter((p) => p.showMain === true);
    const spotlightProject = mainProjects.find((p) => p.spotlight) || mainProjects[0];
    const regularProjects = mainProjects.filter((p) => p.id !== spotlightProject?.id);

    const remainingSlots = Math.max(
        0,
        MAIN_PROJECTS_MAX - (spotlightProject ? 1 : 0)
    );
    const visibleRegularProjects = regularProjects.slice(0, remainingSlots);

    return (
        <Container>
            <div id="projects" className="mx-auto w-full max-w-[1180px]">
                <div className="mt-24 flex flex-row items-end justify-between gap-4 border-b border-black/10 pb-5 max-[600px]:items-start" data-reveal style={{ "--reveal-delay": "120ms" }}>
                    <div>
                        <p className="mb-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-orange">02 / Selected work</p>
                        <h1 className="m-0 text-4xl font-bold tracking-tight text-black sm:text-5xl">Projects<span className="text-orange">.</span></h1>
                    </div>
                    <Link className="inline-block w-fit rounded-full bg-orange px-8 py-4 text-bg no-underline transition duration-220 ease-portfolio hover:-translate-y-px hover:bg-orange-hover hover:shadow-[0_10px_30px_rgba(254,119,67,0.2)]" to="/projects">
                        All Projects
                    </Link>
                </div>

                <div className="mt-10 grid gap-6">
                    {spotlightProject && (
                        <ProjectCard
                            project={spotlightProject}
                            onClick={setSelectedProject}
                            spotlight={true}
                            revealDelayMs={160}
                        />
                    )}
                    <div className="grid grid-cols-3 gap-6 max-[1000px]:grid-cols-2 max-[600px]:grid-cols-1">
                        {visibleRegularProjects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onClick={setSelectedProject}
                                spotlight={false}
                                revealDelayMs={220 + index * 70}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </Container>
    );
}

export default Projects;
