import { About, Contact, Education, Experience, Hero, Projects, Skills, Snapshot } from "@/components/home/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Snapshot />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
