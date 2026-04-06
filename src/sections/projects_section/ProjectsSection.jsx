"use client";

import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Desk ERP - Web Ecosystem",
    description:
      "Arsitektur ulang sistem manajemen perusahaan dari desktop ke web. Mengintegrasikan modul Inventory, Sales, dan Job Costing dengan dashboard analitik real-time menggunakan Supabase sebagai tulang punggung database relasional.",
    image: "/assets/projects/desk_erp.png", 
    tags: ["React", "Vite", "Supabase", "Zustand", "PostgreSQL"],
    liveUrl: "https://www.rikoparts.co.id/",
    githubUrl: "#", 
    category: "Full-Stack Web",
  },
  {
    title: "ERP Desktop Migration (Legacy)",
    description:
      "Sistem ERP berbasis Electron yang menjadi pondasi awal manajemen operasional. Proyek ini merupakan titik awal sebelum akhirnya dimigrasikan ke arsitektur web modern untuk aksesibilitas yang lebih luas.",
    image: "/assets/projects/erp_desktop.png",
    tags: ["Electron", "JavaScript", "Desktop App", "Legacy System"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Desktop Development",
  },
  {
    title: "Save Loan - Internal Finance System",
    description:
      "Platform simpan pinjam internal karyawan yang dibangun dari nol. Fokus pada keamanan data transaksi, otomatisasi kalkulasi bunga, dan antarmuka pengguna yang bersih untuk memudahkan operasional keuangan.",
    image: "/assets/projects/saving_loan.png",
    tags: ["React", "Supabase", "Tailwind CSS", "Financial Logic"],
    liveUrl: "https://oursaveloan.my.id/",
    githubUrl: "#",
    category: "Internal Tool",
  },
  {
    title: "RIKO Mobile Ecosystem",
    description:
      "Aplikasi katalog produk untuk tim lapangan. Mengelola migrasi backend dari Firebase ke Supabase untuk sinkronisasi gambar produk yang lebih cepat dan efisien di perangkat Android.",
    image: "/assets/projects/riko_mobile.png",
    tags: ["Flutter", "Dart", "Supabase", "State Management"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.rikoparts.android",
    githubUrl: "#",
    category: "Mobile App",
  },
  {
    title: "RIKO Product Gallery Web",
    description:
      "Portal galeri produk performa tinggi yang dirancang untuk memberikan akses cepat bagi pelanggan dan sales terhadap ribuan SKU sparepart motor secara real-time.",
    image: "/assets/projects/riko_web.png",
    tags: ["React", "Firebase", "Cloud Storage", "UI/UX"],
    liveUrl: "https://www.rikoparts.co.id/",
    githubUrl: "#",
    category: "Web Application",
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
            {/* Preview Image */}
            <div className="sm:col-span-2">
              <div className="relative aspect-video rounded-lg overflow-hidden border border-border bg-card">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Content */}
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

              <div className="mt-4">
                <span className="text-[10px] font-bold px-2 py-1 bg-muted rounded text-muted-foreground uppercase tracking-widest border border-border/50">
                  {project.category}
                </span>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium text-primary"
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