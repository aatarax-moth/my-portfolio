import Container from "./Container.js";
import { FaLinkedin, FaGithub } from "react-icons/fa";

function Hero() {
  return (
    <Container>
      <div
        className="relative mx-auto mt-28 flex h-[360px] w-full max-w-[1180px] flex-row items-center justify-center gap-16 overflow-visible max-[1160px]:h-auto max-[1060px]:flex-col max-[1060px]:items-center max-[767px]:mt-16 max-[767px]:gap-8"
        data-reveal
        style={{ "--reveal-delay": "40ms" }}
      >
        <div className="relative flex flex-row items-center gap-4">
          <div className="motion-pulse-line h-[320px] w-[35px] bg-orange shadow-[0_0_45px_rgba(254,119,67,0.3)] max-[1060px]:hidden"></div>
          <div className="motion-drift absolute -left-4 -top-10 font-mono text-[0.65rem] tracking-[0.25em] text-orange/70 max-[1060px]:left-0 max-[1060px]:-top-6">01 / INTRO</div>
          <h1 className="m-0 mb-[1.2rem] font-bold tracking-[-0.08em] text-[11.75rem] leading-[0.78] text-orange drop-shadow-[0_18px_40px_rgba(254,119,67,0.14)] max-[767px]:text-[7.5rem]">
            K2Y <br></br>LAB
          </h1>
        </div>
        <div className="flex max-w-[620px] flex-col gap-5">
          <div className="motion-float flex w-fit items-center overflow-hidden rounded-full border border-black/15 bg-white/45 text-[0.9rem] shadow-[0_8px_30px_rgba(26,28,35,0.06)] backdrop-blur transition duration-220 ease-portfolio hover:-translate-y-px hover:bg-black/2 hover:shadow-[0_10px_30px_rgba(26,28,35,0.08)] max-[560px]:flex-wrap">
            <div className="flex items-center gap-2 border-r border-black px-4 py-2 text-black">
              <svg
                className="h-4 w-4 text-black"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 21C16 17 20 13.4183 20 9C20 4.58172 16.4183 1 12 1C7.58172 1 4 4.58172 4 9C4 13.4183 8 17 12 21Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="9"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              <span>Australia</span>
            </div>
            <div className="px-4 py-2 text-black/75">
              <span>Digital Product Developer</span>
            </div>
          </div>
          <p className="text-[1.1rem] leading-[1.65] text-black/80">
            Hi there, I'm Kay. I am a multidisciplinary developer specializing
            in the end-to-end architecture of digital-physical products. My
            expertise bridges user-facing development, 3D graphics pipelines,
            and advanced product design to build high-performance, interactive
            systems. From digital applications to unique products, I build
            things that just make sense. My primary focus is on digital
            software, but my background across both physical and digital build
            cycles helps me create products that are structured, intuitive, and
            complete.
          </p>
          <div className="mt-2 flex flex-row items-center justify-between gap-4 max-[520px]:flex-col max-[520px]:items-start">
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/kineshakay/"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black bg-transparent text-black no-underline transition duration-220 ease-portfolio hover:-translate-y-0.5 hover:border-black hover:bg-black hover:text-bg hover:shadow-[0_12px_26px_rgba(26,28,35,0.16)]"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="https://github.com/aatarax-moth"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black bg-transparent text-black no-underline transition duration-220 ease-portfolio hover:-translate-y-0.5 hover:border-black hover:bg-black hover:text-bg hover:shadow-[0_12px_26px_rgba(26,28,35,0.16)]"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub size={18} />
              </a>
            </div>
            <a className="group inline-flex w-fit items-center gap-3 rounded-full border border-black bg-black px-5 py-3.5 text-sm font-semibold text-bg no-underline shadow-[0_10px_24px_rgba(26,28,35,0.14)] transition duration-220 ease-portfolio hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-bg hover:shadow-[0_14px_32px_rgba(254,119,67,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/45 focus-visible:ring-offset-2" href="#projects">
              Scroll To Projects
              <span className="motion-float transition duration-220 ease-portfolio group-hover:translate-y-1">↓</span>
            </a>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default Hero;
