import { ExternalLink } from "lucide-react";

const experiences = [
  {
    period: "2023 — Sekarang",
    title: "Senior Full Stack Developer",
    company: "TechCorp Indonesia",
    companyUrl: "https://example.com",
    description:
      "Membangun dan maintain komponen kritikal untuk frontend platform. Bekerja sama dengan tim cross-functional termasuk developer, designer, dan product manager untuk mengimplementasikan best practices dalam web accessibility.",
    skills: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    period: "2021 — 2023",
    title: "Full Stack Developer",
    company: "Digital Agency",
    companyUrl: "https://example.com",
    description:
      "Mengembangkan berbagai website dan aplikasi web untuk klien dari berbagai industri. Fokus pada performa, SEO, dan user experience yang optimal.",
    skills: ["JavaScript", "Vue.js", "Laravel", "MySQL", "TailwindCSS"],
  },
  {
    period: "2019 — 2021",
    title: "Frontend Developer",
    company: "Startup XYZ",
    companyUrl: "https://example.com",
    description:
      "Bertanggung jawab atas pengembangan UI/UX untuk aplikasi mobile-first. Berkolaborasi dengan tim backend untuk integrasi API dan optimisasi performa.",
    skills: ["React", "Redux", "SCSS", "REST API", "Git"],
  },
  {
    period: "2017 — 2019",
    title: "Junior Web Developer",
    company: "Software House",
    companyUrl: "https://example.com",
    description:
      "Memulai karir sebagai web developer, belajar fundamental web development dan best practices. Terlibat dalam berbagai proyek website company profile dan e-commerce.",
    skills: ["HTML", "CSS", "JavaScript", "PHP", "WordPress"],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 lg:py-24">
      <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-8 lg:hidden">
        Experience
      </h3>
      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
          >
            <header className="sm:col-span-2 text-xs uppercase tracking-wide text-muted-foreground mt-1">
              {exp.period}
            </header>
            <div className="sm:col-span-6">
              <h4 className="font-medium text-foreground leading-snug">
                <Link
                  href={exp.companyUrl}
                  className="group/link inline-flex items-center gap-1 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {exp.title} · {exp.company}
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </Link>
              </h4>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {exp.description}
              </p>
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
        <Link
          href="/resume.pdf"
          className="group inline-flex items-center gap-2 text-foreground font-medium hover:text-primary transition-colors"
        >
          Lihat Resume Lengkap
          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}