export function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <p className="text-sm text-muted-foreground">
        Dibuat dengan{" "}
        <span className="text-primary">React.js</span> dan{" "}
        <span className="text-primary">TailwindCSS</span>.
        Deployed di{" "}
        <span className="text-primary">Vercel</span>.
      </p>
      <p className="text-xs text-muted-foreground mt-2">
        © {new Date().getFullYear()} Junior Chandra Tannoto. All rights reserved.
      </p>
    </footer>
  );
}