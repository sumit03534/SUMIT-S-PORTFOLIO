import React from 'react'

export default function About() {
    return (
        <div>
            <>
                <section id="about" className="bg-[#f6f6f6] px-[3vw] max-[800px]:px-6">
                    <div className="grid grid-cols-[1fr_2fr] border-y border-[#cfcfcf] pt-[3.6vw] pb-[9vw] max-[800px]:grid-cols-1 max-[800px]:gap-6 max-[800px]:pt-10 max-[800px]:pb-[70px]">
                        <p className="m-0 mt-[0.5vw] text-fluid-label tracking-[0.04em] text-[#555]">
                            A LITTLE ABOUT ME
                        </p>
                        <div className="max-w-[840px]">
                            <h2 className="mb-[2.2vw] text-4xl font-semibold leading-[1.25] tracking-[-0.02em] text-[#1a1a1a] max-[800px]:text-[2rem] max-[800px]:mb-5">
                                Good design softens the noise so clarity can shine through.
                            </h2>
                            <p className="mb-[1.8vw] text-fluid-about-p leading-[1.7] text-[#6b6b6b] max-[800px]:mb-5">
                                I build and design websites, backends, and the cloud they run on. My
                                approach is rooted in curiosity, clarity, and a belief that the smallest
                                details make the biggest difference.
                            </p>
                            <div className="flex flex-wrap gap-[18px] max-md:gap-3">
                                <span className="px-6 py-4 border border-[#bdbdbd] rounded-full text-fluid-tag text-[#1a1a1a] max-md:px-[18px] max-md:py-3 max-md:text-[0.85rem]">
                                    Cloud &amp; DevOps
                                </span>
                                <span className="px-6 py-4 border border-[#bdbdbd] rounded-full text-fluid-tag text-[#1a1a1a] max-md:px-[18px] max-md:py-3 max-md:text-[0.85rem]">
                                    Web Development
                                </span>
                                <span className="px-6 py-4 border border-[#bdbdbd] rounded-full text-fluid-tag text-[#1a1a1a] max-md:px-[18px] max-md:py-3 max-md:text-[0.85rem]">
                                    Web Design
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

            </>

        </div>
    )
}
