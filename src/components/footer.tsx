export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="shell py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="text-[14px] font-medium tracking-[-0.01em] text-fg">
              Shihab Ahammed
            </p>
            <p className="mt-2 max-w-[34ch] font-mono text-[11px] leading-relaxed tracking-[0.04em] text-fg-3">
              Root access to knowledge, one shell at a time.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {[
              { label: "GitHub", href: "https://github.com/ahammed-shihab" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/shihab-ahammed/" },
              { label: "Instagram", href: "https://www.instagram.com/_laz_yyyy__/" },
              { label: "Email", href: "mailto:ahammedshihab15@gmail.com" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="link-underline font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3 transition-colors duration-300 hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-3">
            © {year} Shihab Ahammed
          </span>
          <div className="flex items-center gap-5">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-3">
              Built with Next.js
            </span>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-3 transition-colors hover:text-fg"
            >
              Top
              <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
