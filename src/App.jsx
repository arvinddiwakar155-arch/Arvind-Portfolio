import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsAndGithub from "./components/StatsAndGithub";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ExperienceEducation from "./components/ExperienceEducation";
import Testimonials from "./components/Testimonials";
import ProjectModal from "./components/ProjectModal";
import ResumeModal from "./components/ResumeModal";
import Contact from "./components/Contact";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import RevealOnScroll from "./components/RevealOnScroll";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("portfolio-theme") || "ocean";
    }
    return "ocean";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "ocean" ? "crimson" : "ocean"));
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--bg-body)", color: "var(--text-main)" }}
    >
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero onPreviewResume={() => setResumePreviewOpen(true)} />
        <RevealOnScroll>
          <StatsAndGithub />
        </RevealOnScroll>
        <RevealOnScroll>
          <About />
        </RevealOnScroll>
        <RevealOnScroll>
          <Skills />
        </RevealOnScroll>
        <RevealOnScroll>
          <Projects onSelectProject={(project) => setSelectedProject(project)} />
        </RevealOnScroll>
        <RevealOnScroll>
          <ExperienceEducation />
        </RevealOnScroll>
        <RevealOnScroll>
          <Testimonials />
        </RevealOnScroll>
        <RevealOnScroll>
          <Contact />
        </RevealOnScroll>
      </main>
      <FloatingWhatsApp />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        isOpen={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
      />
    </div>
  );
}
