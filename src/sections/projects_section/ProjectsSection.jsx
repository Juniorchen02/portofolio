"use client";

import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Desk ERP - Enterprise Resource Planning",
    description:
      "A comprehensive internal management system integrating HRIS, Inventory, and Sales modules. Features advanced Job Costing for project profitability analysis and a real-time analytical dashboard for business intelligence.",
    image: "/assets/erp-preview.jpg", 
    tags: ["React", "Supabase", "Zustand", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#", 
    category: "Internal Tool",
  },
  {
    title: "Inventory Forecasting Engine",
    description:
      "Implementation of Holt’s Double Exponential Smoothing algorithm to predict future stock requirements based on historical trends, optimizing working capital and mitigating overstock risks.",
    image: "/assets/forecasting.jpg",
    tags: ["Algorithm", "Data Analytics", "PostgreSQL Functions"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Mathematical Logic",
  },
  {
    title: "RIKO Mobile Ecosystem",
    description:
      "A product catalog mobile application designed for field teams and customers. Supports real-time product image synchronization and offline access through seamless Supabase Storage integration.",
    image: "/assets/mobile-app.jpg",
    tags: ["Flutter", "Dart", "Supabase", "Mobile Development"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.rikoparts.android",
    githubUrl: "#",
    category: "Mobile App",
  },
  {
    title: "Hardware & AI Automation (R&D)",
    description:
      "Business automation modules currently in development, featuring Zebra Printer integration for warehouse labeling and OCR technology for automated invoice digitalization.",
    image: "/assets/automation.jpg",
    tags: ["ZPL", "OCR", "Amazon Textract", "Automation"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Research & Development",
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
            className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100! lg:group-hover/list:opacity-50"
          >
            <div className="sm:col-span-2">
              <div className="relative aspect-video rounded-lg overflow-hidden border border-border bg-card">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform group-hover:scale-105"
                />
              </div>
            </div>
            <div className="sm:col-span-6">
              <h4 className="font-medium text-foreground leading-snug">
                <a
                  href={project.liveUrl}
                  className="group/link inline-flex items-center gap-1 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.title}
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </a>
              </h4>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {project.description}
              </p>
              <div className="mt-4 flex items-center gap-4">
                <span className="text-[10px] font-bold px-2 py-1 bg-muted rounded text-muted-foreground uppercase tracking-widest border border-border/50">
                  {project.category}
                </span>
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
        <a
          href="https://github.com/username"
          className="group inline-flex items-center gap-2 text-foreground font-medium hover:text-primary transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Full Project Archive
          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}