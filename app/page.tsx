import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import DesignModeController from "@/components/DesignModeController";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <DesignModeController />
      <CustomCursor />
      <main className="relative z-[1]">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="relative z-[1] py-10 px-10 flex justify-between gap-6 font-sans text-[13px] text-txt-muted max-[900px]:px-5">
        <div>!Aøkigahara (Aokigahara) © 2026</div>
        <div>Built with Next.js</div>
      </footer>
    </>
  );
}
