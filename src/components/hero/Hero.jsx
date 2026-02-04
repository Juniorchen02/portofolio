import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:email@example.com", label: "Email" },
];

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

const Hero = () => {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          Riko S.
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          Full Stack Developer
        </h2>
        <p className="mt-4 max-w-xs leading-normal text-slate-400">
          Membangun pengalaman digital yang accessible, pixel-perfect, dan performa tinggi.
        </p>

        {/* Navigasi Desktop */}
        <nav className="nav hidden lg:block mt-16">
          <ul className="w-max">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="group flex items-center py-3 active"
                >
                  <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-primary"></span>
                  <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Social Links */}
      <ul className="ml-1 mt-8 flex items-center gap-5 lg:mt-0">
        {socialLinks.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              className="block hover:text-primary transition-colors text-slate-400"
              target="_blank"
              rel="noreferrer"
            >
              <social.icon className="h-6 w-6" />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default Hero;