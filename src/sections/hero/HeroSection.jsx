"use client";

import { Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/Juniorchen02", label: "GitHub" },
  { icon: Github, href: "https://github.com/rikosdi01", label: "GitHub" },
  { icon: Linkedin, href: "www.linkedin.com/in/junior-chandra-tannoto-349256302", label: "LinkedIn" },
  { icon: Mail, href: "mailto:chen.junior20@gmail.com", label: "Email" },
];

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Sidebar - Fixed on large screens */}
      <aside className="lg:fixed lg:top-0 lg:left-0 lg:h-screen lg:w-1/2 flex flex-col justify-between p-8 lg:p-16">
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Junior Chandra Tannoto
          </h1>
          <h2 className="text-lg lg:text-xl font-medium text-primary mt-2">
            Lead Software Engineer | Full-Stack Developer
          </h2>
          <p className="text-muted-foreground mt-4 max-w-sm leading-relaxed">
            I architect and build scalable, <span className="text-foreground font-medium">enterprise-grade systems</span>, 
            seamlessly integrating robust database architectures with efficient, high-performance user experiences.
          </p>

          {/* Navigation - Desktop only */}
          <nav className="hidden lg:block mt-16">
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group flex items-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span className="w-8 h-px bg-muted-foreground group-hover:w-16 group-hover:bg-foreground transition-all mr-4" />
                    <span className="text-xs uppercase tracking-widest font-medium">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-5 mt-8 lg:mt-0">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label={social.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </aside>

      {/* Right spacer for layout */}
      <div className="hidden lg:block lg:w-1/2" />
    </section>
  );
}