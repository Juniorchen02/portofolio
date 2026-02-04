"use client";

import { useEffect } from "react";
import { HeroSection } from "../hero/HeroSection";
import { AboutSection } from "../about/AboutSection";
import { ExperienceSection } from "../experience/ExperienceSection";
import { ProjectsSection } from "../projects_section/ProjectsSection";
import { ContactSection } from "../contact/ContactSection";
import { Footer } from "../footer/Footer";

export default function Home() {
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-background">
      {/* Subtle gradient background */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />

      {/* Cursor spotlight effect */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(600px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(94, 234, 212, 0.06), transparent 80%)",
        }}
      />

      <div className="relative mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* Left Column - Hero/Sidebar */}
          <HeroSection />

          {/* Right Column - Content */}
          <main className="lg:w-1/2 lg:py-24 group/list">
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <ContactSection />
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
}