import { useEffect, useRef } from "react";

function ProjectModal({ project, onClose }) {
    const onCloseRef = useRef(onClose);
    const closeButtonRef = useRef(null);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        if (!project) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") onCloseRef.current?.();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        document.addEventListener("keydown", handleKeyDown);
        closeButtonRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [project]);

    if (!project) return null;

    return (
        <div className="fixed inset-0 z-[1000] flex animate-modal-overlay-in items-center justify-center bg-black/50 p-4 backdrop-blur" onClick={onClose}>
            <div
                className="max-h-[85vh] w-[90%] max-w-[600px] animate-modal-box-in overflow-y-auto rounded-2xl bg-black p-8 text-bg shadow-[0_28px_80px_rgba(0,0,0,0.35)]"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} project details`}
            >
                <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="mb-4 w-full rounded-lg"
                    loading="lazy"
                    decoding="async"
                />

                <h2 className="mb-3 text-2xl font-bold tracking-tight sm:text-3xl">{project.title}</h2>

                {project.link ? (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live project in a new tab`}
                        className="group mb-5 inline-flex w-fit items-center gap-3 rounded-full border border-orange bg-orange px-4 py-3 text-sm font-semibold text-bg no-underline shadow-[0_8px_20px_rgba(254,119,67,0.2)] transition duration-220 ease-portfolio hover:-translate-y-0.5 hover:border-orange-hover hover:bg-orange-hover hover:shadow-[0_14px_30px_rgba(254,119,67,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                        <span>Open live project</span>
                        <svg
                            className="h-4 w-4 shrink-0 transition duration-220 ease-portfolio group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path d="M14 4H20V10M20 4L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M18 13V19C18 19.5523 17.5523 20 17 20H5C4.44772 20 4 19.5523 4 19V7C4 6.44772 4.44772 6 5 6H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                ) : project.availability === "work-in-progress" ? (
                    <div className="mb-5 inline-flex w-fit items-center gap-3 rounded-xl border border-orange/35 bg-orange/10 px-4 py-3 text-sm font-semibold text-orange" role="note">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-orange" aria-hidden="true" />
                        <span>Work in progress · Details coming soon</span>
                    </div>
                ) : (
                    <div className="mb-5 inline-flex w-fit items-center gap-3 rounded-xl border border-orange/35 bg-orange/10 px-4 py-3 text-sm font-semibold text-orange" role="note">
                        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
                            <path d="M8 10V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <span>Internal use only · Confidential</span>
                    </div>
                )}

                <p className="mb-4 text-bg">{project.description}</p>

                <div className="mb-6 flex flex-wrap gap-2">
                    {project.software.map((item, i) => (
                        <span className="rounded-full border border-bg px-3.5 py-1.5 text-[0.85rem] text-bg transition duration-220 ease-portfolio hover:-translate-y-px hover:bg-bg/8" key={`software-${i}`}>{item}</span>
                    ))}
                    {project.topics.map((item, i) => (
                        <span className="rounded-full border border-bg px-3.5 py-1.5 text-[0.85rem] text-bg transition duration-220 ease-portfolio hover:-translate-y-px hover:bg-bg/8" key={`topic-${i}`}>{item}</span>
                    ))}
                    {project.languages.map((item, i) => (
                        <span className="rounded-full border border-bg px-3.5 py-1.5 text-[0.85rem] text-bg transition duration-220 ease-portfolio hover:-translate-y-px hover:bg-bg/8" key={`language-${i}`}>{item}</span>
                    ))}
                </div>

                <button ref={closeButtonRef} className="cursor-pointer rounded-full border border-bg/20 bg-bg px-6 py-2.5 font-bold text-black shadow-[0_6px_16px_rgba(251,251,251,0.08)] transition duration-220 ease-portfolio hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-bg hover:shadow-[0_12px_26px_rgba(254,119,67,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black" onClick={onClose}>Close</button>
            </div>
        </div>
    );
}

export default ProjectModal;
