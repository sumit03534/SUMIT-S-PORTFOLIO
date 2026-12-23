import React from 'react'
import ArrowUpRight from '../home-components/Arrow'



export default function Footer() {
    return (
        <div>
            <>
                <footer id="contac" className="bg-[#1c1c1c] text-[#f6f6f6] px-[4vw] py-[50px]">
                    <div className="flex justify-between items-center flex-wrap gap-4 pt-7 border-t border-[#3a3a3a] text-[15px] text-[#a8a8a8] max-[600px]:flex-col max-[600px]:items-start">
                        <span>© 2026 Sumit</span>
                        <div className="flex gap-9 max-[800px]:gap-5 max-[800px]:flex-wrap">
                            <a
                                className="inline-flex items-center gap-1 text-[#e6e6e6] no-underline transition-colors hover:text-white hover:underline"
                                href="mailto:sumitkr2075@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Gmail <ArrowUpRight />
                            </a>
                            <a
                                className="inline-flex items-center gap-1 text-[#e6e6e6] no-underline transition-colors hover:text-white hover:underline"
                                href="https://github.com/sumit03534"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                GitHub <ArrowUpRight />
                            </a>
                            <a
                                className="inline-flex items-center gap-1 text-[#e6e6e6] no-underline transition-colors hover:text-white hover:underline"
                                href="https://www.linkedin.com/in/sumit-kumar-840u/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                LinkedIn <ArrowUpRight />
                            </a>
                            <a
                                className="text-[#e6e6e6] no-underline transition-colors hover:text-white hover:underline"
                                href="#home"
                            >
                                Back to top ↑
                            </a>
                        </div>
                    </div>
                </footer>


            </>



        </div>
    )
}
