import Image from "next/image";
import Firstsec from "./components/home-components/Firstsec";
import About from "./components/home-components/About";
import Services from "./components/home-components/Services";
import Contact from "./components/home-components/Contact";

export default function Home() {
  return (
    <>
      <Firstsec />
      <About />
      <Services />
      <Contact />
    </>
  );
}
