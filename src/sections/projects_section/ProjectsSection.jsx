"use client";

import { ExternalLink, Github, Star } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Platform e-commerce full-stack dengan fitur keranjang belanja, pembayaran, dan dashboard admin. Dibangun dengan fokus pada performa dan user experience.",
    image: "/projects/ecommerce.jpg",
    tags: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    stars: 128,
  },
  {
    title: "Task Management App",
    description:
      "Aplikasi manajemen tugas real-time dengan fitur kolaborasi tim, drag-and-drop, dan notifikasi. Menggunakan WebSocket untuk update real-time.",
    image: "/projects/taskapp.jpg",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    stars: 89,
  },
  {
    title: "AI Content Generator",
    description:
      "Tool generator konten berbasis AI untuk membantu content creator. Mengintegrasikan OpenAI API dengan antarmuka yang intuitif.",
    image: "/projects/aigenerator.jpg",
    tags: ["Next.js", "OpenAI", "TailwindCSS", "Vercel AI"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    stars: 256,
  },
  {
    title: "Portfolio Template",
    description:
      "Template portfolio modern dan customizable untuk developer dan designer. Fully responsive dengan dark mode support.",
    image: "/projects/portfolio.jpg",
    tags: ["React", "TailwindCSS", "Framer Motion"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    stars: 412,
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 lg:py-24">
      <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-8 lg:hidden">
        Projects
      </h3>
      <div className="space-y-16">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
          >
            <div className="sm:col-span-2">
              <div className="relative aspect-video rounded-lg overflow-hidden border border-border bg-card">
                <image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
            </div>
            <div className="sm:col-span-6">
              <h4 className="font-medium text-foreground leading-snug">
                <Link
                  href={project.liveUrl}
                  className="group/link inline-flex items-center gap-1 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.title}
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </Link>
              </h4>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {project.description}
              </p>
              <div className="mt-4 flex items-center gap-4">
                <Link
                  href={project.githubUrl}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-4 h-4" />
                  <Star className="w-3 h-3 fill-current" />
                  <span>{project.stars}</span>
                </Link>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <Link
          href="https://github.com"
          className="group inline-flex items-center gap-2 text-foreground font-medium hover:text-primary transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Lihat Semua Proyek di GitHub
          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}