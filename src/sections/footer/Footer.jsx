export function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <p className="text-sm text-muted-foreground">
        Built with{" "}
        <span className="text-primary">React.js</span> and{" "}
        <span className="text-primary">Tailwind CSS</span>. 
        Deployed on{" "}
        <span className="text-primary">Vercel</span>.
      </p>
      <p className="text-xs text-muted-foreground mt-2">
        © {new Date().getFullYear()} Junior Chandra Tannoto. All rights reserved.
      </p>
    </footer>
  );
}