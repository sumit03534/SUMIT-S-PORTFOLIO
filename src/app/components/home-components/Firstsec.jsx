"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const WORDS = ["Web Developer", "Web Designer", "DevOps Engineer"];

export default function Firstsec() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[index];
    let delay = deleting ? 30 : 50;
    if (!deleting && text === word) delay = 1500;
    if (deleting && text === "") delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % WORDS.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <section
      id="home"
      className="flex justify-around items-center my-[60px] max-[900px]:flex-col-reverse max-[900px]:items-stretch max-[900px]:justify-start max-[900px]:gap-[50px] max-[900px]:mt-[70px] max-[900px]:mb-12 max-[900px]:px-6"
    >
      <div className="w-[30%] my-[60px] max-[1100px]:w-[38%] max-[900px]:w-full max-[900px]:m-0">
        <Image
          src="/bg.png"
          alt="Illustration of Sumit working"
          width={800}
          height={800}
          priority
          className="w-full h-auto max-[900px]:block max-[900px]:max-w-[480px] max-[900px]:mx-auto"
        />
      </div>

      <div className="w-[42%] my-[60px] text-[4rem] max-[1100px]:w-[46%] max-[1100px]:text-[3rem] max-[900px]:w-full max-[900px]:m-0 max-[900px]:text-[length:clamp(2rem,7.5vw,3rem)] max-[900px]:leading-[1.25] max-[900px]:min-h-[5.6em]">
        Hi, My name is <span className="font-bold">Sumit</span> and I am a
        passionate{" "}
        <span className="font-bold">
          {text}
          <span className="animate-pulse">|</span>
        </span>

        <div className="mt-10 flex flex-wrap gap-5 max-[600px]:flex-col">
          <a
            className="px-[38px] py-[18px] rounded-full border border-[#1c1c1c] text-xl font-medium leading-none no-underline text-[#1c1c1c] bg-transparent transition-colors duration-200 hover:bg-[#1c1c1c] hover:text-white max-[600px]:w-full max-[600px]:whitespace-nowrap max-[600px]:text-center max-[600px]:text-[1.1rem] max-[600px]:px-6"
            href="https://drive.google.com/file/d/1aUZj1O77j71AjUA7juZqNXcNS3A6RzeE/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download resume
          </a>
        </div>
      </div>
    </section>
  );
}