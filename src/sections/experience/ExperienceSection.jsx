import { AlertTriangle, ChevronUp, ExternalLink } from "lucide-react";
import { useState } from "react";

const experiences = [
  {
    period: "2026",
    title: "Full Stack Developer (Solo Architect)",
    company: "Personal",
    companyUrl: "https://nexa-erp-omega.vercel.app/",
    description:
      "Architected and built NexaERP, an ERP system tailored for Indonesian motorcycle spare parts businesses. Redesigned the product catalog around a parent-product/variation architecture where every item guarantees at least one transactable SKU, with database-level price cascading, OEM number integrity checks against active and retired conflicts, and cascading status/visibility rules between parent products and their variations. Built with a strict repository-service pattern and RPC-driven writes for full data integrity.",
    skills: ["Next.js", "TypeScript", "Supabase", "Zustand", "Shadcn UI", "PostgreSQL"],
  },
  {
    period: "2026",
    title: "Full Stack Developer",
    company: "Personal",
    companyUrl: "https://e-commerce-phi-two-17.vercel.app/",
    description:
      "Built a modern e-commerce SaaS platform with a dark glassmorphism aesthetic. Implemented persistent shopping cart with Zustand, dynamic product detail pages with variant selection (color/size), and advanced UI/UX including custom glassmorphism components, skeleton loading for LCP optimization, and fully responsive design. Architected with Next.js App Router for scalable modular codebase.",
    skills: ["Next.js 15", "TypeScript", "Zustand", "Tailwind CSS", "Lucide Icons"],
  },
  {
    period: "2026",
    title: "Full Stack Developer (Solo Architect)",
    company: "Personal",
    companyUrl: "https://company-erp-chi.vercel.app/",
    description:
      "Architected and built a cloud-based multi-tenant ERP system from scratch. Features include role-based access (Super Admin & Workspace Admin), a global dashboard for cross-organization analytics, and independent workspace modules for Inventory, Sales, Purchasing, and HR. Implemented real-time revenue aggregation, automated stock validation on order creation, and a theme engine with dark/light mode user preferences.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Supabase", "React Router", "Multi-Tenant Architecture"],
  },
  {
    period: "2025 — PRESENT",
    title: "Full Stack Developer (Lead Engineer)",
    company: "RIKO Parts",
    companyUrl: "/",
    description:
      "Held full responsibility for architecting and developing 'Desk ERP' from the ground up. Currently focused on building Job Costing modules and spearheading R&D for hardware integration (Zebra Printers & OCR) to automate inventory workflows and digitalize invoices, significantly boosting operational efficiency.",
    skills: ["React (Vite)", "Supabase", "Zustand", "R&D", "Business Automation"],
    reason: "Sensitive enterprise data - needs rebuild with dummy dataset for public demo."
  },
  {
    period: "2025",
    title: "Full Stack Developer",
    company: "RIKO Parts",
    companyUrl: "",
    description:
      "Led the strategic transition of the ERP infrastructure from an Electron-based desktop application to a modern Web platform, enhancing system accessibility and cross-device performance.",
    skills: ["React (Vite)", "Electron", "Supabase", "PostgreSQL"],
    reason: "Sensitive enterprise data - needs rebuild with dummy dataset for public demo."
  },
  {
    period: "2025",
    title: "Full Stack Developer",
    company: "RIKO Parts",
    companyUrl: "https://oursaveloan.my.id/",
    description:
      "Built an internal Employee Savings and Loan platform from scratch, providing a secure and scalable digital solution for the company's internal financial management.",
    skills: ["React (Vite)", "Supabase", "Clean UI", "Git"],
    reason: "Confidential employee financial data - requires sanitized version."
  },
  {
    period: "2024 — 2025",
    title: "Mobile App Developer",
    company: "RIKO Parts",
    companyUrl: "https://play.google.com/store/apps/details?id=com.rikoparts.android",
    description:
      "Developed a mobile product catalog integrated with a real-time database. Executed a backend migration from Firebase to Supabase to achieve more efficient image synchronization and optimized cloud storage management.",
    skills: ["Flutter", "Dart", "Supabase", "Firebase", "State Management"],
  },
  {
    period: "2024",
    title: "Full Stack Developer",
    company: "RIKO Parts",
    companyUrl: "https://www.rikoparts.co.id/",
    description:
      "Developed a high-performance product gallery web portal to empower field teams and customers with real-time access to product data.",
    skills: ["React", "Firebase", "CSS", "Cloud Storage"],
  },
  {
    period: "2024",
    title: "Full Stack Developer",
    company: "Personal",
    companyUrl: "https://github.com/rikosdi01/web_orders",
    description:
      "Developed a fully integrated web orders management system for daily operations. Combined a React frontend with a Node.js/Express backend on Firebase, enabling order tracking, processing, and dashboard analytics.",
    skills: ["React", "Node.js", "Firebase", "Express", "Vite"],
  },
  {
    period: "2024",
    title: "Full Stack Developer",
    company: "Personal",
    companyUrl: "https://github.com/rikosdi01/web_equality",
    description:
      "Built a product mapping system for efficient SKU equality matching, integrating Algolia for instant search and Firebase for real‑time data management. The system streamlines cross‑referencing of equivalent products across catalogs.",
    skills: ["React", "Algolia", "Firebase", "Node.js", "Express"],
  },
  {
    period: "2023",
    title: "Python Developer (R&D)",
    company: "Personal",
    companyUrl: "https://github.com/rikosdi01/image_processing",
    description:
      "Developed a suite of research and development tools for image processing and computer vision using Python. Implemented object detection, morphological operations, and thresholding techniques with OpenCV and TensorFlow. Built a desktop GUI with Tkinter to interactively test and visualize algorithms.",
    skills: ["Python", "TensorFlow", "OpenCV", "Deep Learning", "Tkinter"],
  },
  {
    period: "2023",
    title: "Python Developer (Automation)",
    company: "Personal",
    companyUrl: "https://github.com/rikosdi01/barcode_scan",
    description:
      "Developed a cloud-based inventory management system with real-time barcode scanning and synchronization. Leveraged OpenCV and ZXing-CPP for barcode decoding, integrated with Google Sheets API for live data storage, and built a desktop GUI with Tkinter to streamline warehouse scanning workflows.",
    skills: ["Python", "OpenCV", "Google Sheets API", "ZXing-CPP", "Tkinter"],
  },
  {
    period: "2023",
    title: "Full Stack Developer (Project-Based)",
    company: "RIKO Parts",
    companyUrl: "https://github.com/rikosdi01/inventory_management",
    description:
      "Developed a full-stack inventory management system featuring Firebase Realtime Database integration. Implemented instant data synchronization for warehouse operations, including precise shelf location tracking and comprehensive CRUD workflows.",
    skills: ["JavaScript", "Firebase", "Realtime DB", "Cloud Integration"],
  },
  {
    period: "2023",
    title: "Frontend Developer (R&D)",
    company: "RIKO Parts",
    companyUrl: "https://github.com/rikosdi01/inventory_management_concept",
    description:
      "Conducted early research and development for warehouse stock management interfaces. Focused on crafting clean input form architectures and responsive stock monitoring tables as a foundation for future enterprise solutions.",
    skills: ["HTML", "CSS", "UI Design", "Early R&D"],
  },
  {
    period: "2023",
    title: "RikoParts Early Mobile Catalog",
    company: "RIKO Parts",
    companyUrl: "https://github.com/rikosdi01/mobile_product_catalog",
    description: "Conducted initial Research & Development for mobile solutions. Built foundational UI workflows for inventory tracking and journaling apps using Flutter, focusing on cross-platform performance and responsive layout design.",
    skills: ["Flutter", "Dart", "UI/UX Architecture", "R&D"],
  },
];

export function ExperienceSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleExperiences = isExpanded ? experiences : experiences.slice(0, 5);

  return (
    <section id="experience" className="py-16 lg:py-24">
      <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-8 lg:hidden">
        Experience
      </h3>
      <div className="space-y-12">
        {visibleExperiences.map((exp, index) => (
          <div
            key={index}
            className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100! lg:group-hover/list:opacity-50"
          >
            <header className="sm:col-span-2 text-xs uppercase tracking-wide text-muted-foreground mt-1">
              {exp.period}
            </header>
            <div className="sm:col-span-6">
              <h4 className="font-medium text-foreground leading-snug">
                {/* Jika ada reason, tidak gunakan link */}
                {exp.reason ? (
                  <span className="inline-flex items-center gap-1">
                    {exp.title} · {exp.company}
                  </span>
                ) : exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    className="group/link inline-flex items-center gap-1 hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {exp.title} · {exp.company}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    {exp.title} · {exp.company}
                  </span>
                )}
              </h4>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {exp.description}
              </p>
              {/* Reason alert */}
              {exp.reason && (
                <p className="mt-2 text-xs text-yellow-600 dark:text-yellow-400 flex items-start gap-1">
                  <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
                  <span>{exp.reason}</span>
                </p>
              )}
              <ul className="mt-4 flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="group inline-flex items-center gap-2 text-foreground font-medium hover:text-primary transition-colors"
        >
          {isExpanded ? "Show Less" : "View Full Resume"}
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          )}
        </button>
      </div>
    </section>
  );
}
