import Flip from "./Flip";

const CARDS = [
    {
        tone: "bg-[#1c1c1c] text-[#f6f6f6]",
        top: (
            <>
                FULL-STACK
                <br />
                WEB PROJECTS
            </>
        ),
        big: (
            <>
                Web
                <br />
                development
            </>
        ),
        back: [
            "Responsive layouts",
            "HTML, CSS & JavaScript",
            "Java backend APIs",
            "Cloud deployment on AWS",
        ],
        title: "Web Development — Ideas, built for the web",
        tags: "HTML · CSS · JavaScript",
    },
    {
        tone: "bg-[#d9d9d9] text-[#1a1a1a]",
        top: (
            <>
                FULL-STACK
                <br />
                WEB PROJECTS
            </>
        ),
        big: (
            <>
                Cloud,
                <br />
                And DevOps
            </>
        ),
        back: [
            "VPC, subnets & route tables",
            "Internet gateway & NAT",
            "Security groups & NACLs",
            "Everything defined in Terraform",
        ],
        title: "Cloud & DevOps — Ideas, built for the cloud",
        tags: "LINUX · NETWORKING · DOCKER",
    },
];

export default function Services() {
    return (
        <section
            id="services"
            className="bg-[#f6f6f6] px-[3vw] pb-[6vw] max-[800px]:px-[4vw] max-[800px]:pb-20"
        >
            <div className="pt-[3.2vw] max-[800px]:pt-12">
                <div className="flex justify-between items-center mb-[2.8vw]">
                    <h2 className="m-0 text-2xl font-normal text-[#1a1a1a] max-[800px]:text-[32px]">
                        Services
                    </h2>
                    <span className="text-fluid-label text-[#555]">01 — 02</span>
                </div>

                <div className="grid grid-cols-2 gap-[1.6vw] max-[800px]:gap-7 max-[600px]:grid-cols-1 max-[600px]:gap-10">
                    {CARDS.map((card) => (
                        <div
                            key={card.title}
                            className="group/card min-w-0 text-[#1a1a1a] max-[800px]:@container"
                        >
                            <Flip className="[perspective:1400px] cursor-pointer outline-none transition-transform duration-300 group-hover/card:-translate-y-1">
                                <div className="relative transform-3d transition-transform duration-700 ease-[cubic-bezier(0.4,0.2,0.2,1)] group-[.flipped]/flip:rotate-y-180">
                                    {/* front */}
                                    <div
                                        className={`flex flex-col justify-between aspect-[1.38/1] p-[5.6%] max-[600px]:aspect-[1.1/1] backface-hidden ${card.tone}`}
                                    >
                                        <div className="flex justify-start items-start text-fluid-tile leading-[1.3] tracking-[0.02em] max-[800px]:text-[1.6cqw] max-[600px]:text-[3.4cqw]">
                                            <span>{card.top}</span>
                                        </div>
                                        <div className="text-7xl leading-[1.02] font-bold tracking-[-0.04em] max-[800px]:text-[12cqw] max-[600px]:text-[13cqw]">
                                            {card.big}
                                        </div>
                                        <div className="flex justify-end items-end text-fluid-tile leading-[1.3] tracking-[0.02em] max-[800px]:text-[1.6cqw] max-[600px]:text-[3.4cqw]">
                                            <span>EST. 2026</span>
                                        </div>
                                    </div>

                                    {/* back */}
                                    <div
                                        className={`absolute inset-0 rotate-y-180 flex flex-col justify-between aspect-[1.38/1] p-[5.6%] max-[600px]:aspect-[1.1/1] backface-hidden ${card.tone}`}
                                    >
                                        <span className="text-fluid-tile tracking-[0.04em] opacity-70 max-[800px]:text-[1.6cqw] max-[600px]:text-[3.2cqw]">
                                            WHAT&apos;S INSIDE
                                        </span>
                                        <ul className="list-none m-0 p-0">
                                            {card.back.map((item) => (
                                                <li
                                                    key={item}
                                                    className="py-[1.1vw] border-t border-current text-fluid-back font-light last:border-b max-[800px]:py-[1.8cqw] max-[800px]:text-[3.2cqw] max-[600px]:py-[2.6cqw] max-[600px]:text-[4.8cqw]"
                                                >
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                        <span className="text-fluid-tile tracking-[0.04em] opacity-70 max-[800px]:text-[1.6cqw] max-[600px]:text-[3.2cqw]">
                                            Click to flip back
                                        </span>
                                    </div>
                                </div>
                            </Flip>

                            <div className="flex justify-between items-center gap-3 mt-[1.6vw] max-[800px]:mt-5">
                                <h3 className="m-0 text-fluid-card font-normal max-[800px]:text-2xl max-[600px]:text-xl">
                                    {card.title}
                                </h3>
                                <a
                                    href="#"
                                    className="text-inherit no-underline text-fluid-arrow transition-transform duration-[250ms] group-hover/card:translate-x-[3px] group-hover/card:-translate-y-[3px] max-[800px]:text-[22px]"
                                >
                                    ↗
                                </a>
                            </div>

                            <div className="flex justify-between gap-3 mt-[0.8vw] text-fluid-meta text-[#6b6b6b] max-[800px]:mt-3 max-[800px]:text-[15px] max-[600px]:flex-col max-[600px]:gap-1 max-[600px]:text-sm">
                                <span>{card.tags}</span>
                                <span>Personal project</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}