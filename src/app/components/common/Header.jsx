"use client";

import { useState, useEffect } from "react";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact Me", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="bg-white max-md:sticky max-md:top-0 max-md:z-50">
      <nav
        id="nav"
        className={`group/nav ${open ? "open" : ""} flex justify-around items-center h-20 bg-white max-md:relative max-md:h-16 max-md:px-5 max-md:justify-between`}
      >
        <div className="text-2xl font-bold max-md:text-[1.05rem]">
          <a href="#home" className="no-underline text-black">
            SUMIT&apos;S PORTFOLIO
          </a>
        </div>

        <button
          type="button"
          id="menuToggle"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="menu"
          className="flex md:hidden flex-col justify-center gap-[5px] size-11 p-[10px] bg-transparent border-0 cursor-pointer"
        >
          <span className="block w-full h-0.5 bg-black transition-all duration-300 group-[.open]/nav:translate-y-[7px] group-[.open]/nav:rotate-45" />
          <span className="block w-full h-0.5 bg-black transition-all duration-300 group-[.open]/nav:opacity-0" />
          <span className="block w-full h-0.5 bg-black transition-all duration-300 group-[.open]/nav:-translate-y-[7px] group-[.open]/nav:-rotate-45" />
        </button>

        <div
          id="menu"
          className="max-md:absolute max-md:top-full max-md:left-0 max-md:right-0 max-md:bg-white max-md:border-b max-md:border-[#e5e5e5] max-md:max-h-0 max-md:overflow-hidden max-md:transition-[max-height] max-md:duration-300 group-[.open]/nav:max-md:max-h-80"
        >
          <ul className="flex justify-center m-0 p-0 max-md:flex-col max-md:items-stretch max-md:px-5 max-md:pt-2 max-md:pb-4">
            {LINKS.map((link) => (
              <li
                key={link.href}
                className="list-none mx-[23px] max-md:m-0 max-md:py-3 max-md:border-b max-md:border-[#f0f0f0] max-md:last:border-b-0"
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="no-underline text-black hover:text-[grey]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}