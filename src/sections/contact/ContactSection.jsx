import { Link } from "react-router-dom";

export function ContactSection() {
  return (
    <section id="contact" className="py-16 lg:py-24">
      <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-6 lg:hidden">
        Contact
      </h3>
      <div className="max-w-lg">
        <h4 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
          Mari Bekerja Sama
        </h4>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Jika Anda ingin mendiskusikan proyek atau hanya ingin say hi,
          saya selalu terbuka untuk berbicara. Inbox saya selalu terbuka!
        </p>
        <Link
          href="mailto:hello@example.com"
          className="inline-flex mt-8 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
        >
          Hubungi Saya
        </Link>
      </div>
    </section>
  );
}