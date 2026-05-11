import { Link } from "react-router-dom";

export function ContactSection() {
  return (
    <section id="contact" className="py-16 lg:py-24">
      <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium mb-6 lg:hidden">
        Contact
      </h3>
      <div className="max-w-lg">
        <h4 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
          Let’s Work Together
        </h4>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Whether you want to discuss a potential project, have a question, 
          or just want to say hi, I’m always open to a conversation. 
          My inbox is always open!
        </p>
        <a
          href="mailto:chen.junior20@gmail.com"
          className="inline-flex mt-8 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
}