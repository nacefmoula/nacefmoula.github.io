import Spotlight from "@/components/Spotlight";
import Hero from "@/components/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Spotlight />

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-base"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="lg:flex lg:gap-16">
          {/* Left pane — sticky, ~40% on desktop */}
          <div className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-2/5 lg:flex-col">
            <Hero />
          </div>

          {/* Right pane — scrollable, ~60% on desktop */}
          <div className="space-y-20 py-16 lg:w-3/5 lg:py-24">
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </div>
        </div>
      </div>
    </main>
  );
}
