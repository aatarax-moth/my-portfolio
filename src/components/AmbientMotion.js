function AmbientMotion() {
    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
            <svg className="absolute -right-40 top-24 h-[520px] w-[520px] text-orange opacity-[0.13] max-[767px]:-right-56 max-[767px]:top-40" viewBox="0 0 520 520" fill="none">
                <g className="ambient-globe-spin" transform="translate(260 260)">
                    <circle r="178" stroke="currentColor" strokeWidth="1" strokeDasharray="4 10" />
                    <ellipse rx="178" ry="72" stroke="currentColor" strokeWidth="1" />
                    <ellipse rx="178" ry="126" stroke="currentColor" strokeWidth="1" />
                    <ellipse rx="72" ry="178" stroke="currentColor" strokeWidth="1" />
                    <ellipse rx="126" ry="178" stroke="currentColor" strokeWidth="1" />
                    <path d="M-178 0H178M0-178V178" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
                </g>
                <circle cx="260" cy="260" r="202" stroke="currentColor" strokeWidth="1" strokeDasharray="2 14" className="ambient-orbit" />
            </svg>

            <svg className="absolute left-[4%] top-[42%] h-64 w-[38rem] text-black opacity-[0.07] max-[767px]:left-[-18rem]" viewBox="0 0 608 256" fill="none">
                <path className="ambient-line ambient-line-delay-1" d="M0 188C92 28 190 28 280 188S468 348 608 86" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 12" />
                <path className="ambient-line ambient-line-delay-2" d="M0 216C100 84 198 76 286 190S470 298 608 42" stroke="currentColor" strokeWidth="1" strokeDasharray="3 16" />
                <path d="M0 190H608" stroke="currentColor" strokeWidth="1" strokeDasharray="2 18" />
            </svg>

            <div className="ambient-dot absolute left-[18%] top-[34%] h-1.5 w-1.5 rounded-full bg-orange opacity-60" />
            <div className="ambient-dot ambient-dot-delay absolute right-[25%] top-[66%] h-1 w-1 rounded-full bg-black opacity-40" />
        </div>
    );
}

export default AmbientMotion;
