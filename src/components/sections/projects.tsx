import Reveal from "@/components/reveal";
import SectionLabel from "@/components/section-label";

const projects = [
  {
    title: "Bus Reservation System",
    description:
      "Console reservation system in C++ with file-backed persistence, seat allocation, and passenger records. Built to practise RAII and keeping I/O separate from logic.",
    tags: ["C++", "File I/O", "Data structures"],
    href: "https://github.com/ahammed-shihab",
  },
  {
    title: "Linux Customization Lab",
    description:
      "Dotfiles, scripts, and ricing configs for Arch, Fedora, and Kali — a reproducible setup that rebuilds a working environment from one bootstrap script.",
    tags: ["Bash", "Linux", "Dotfiles"],
    href: "https://github.com/ahammed-shihab",
  },
  {
    title: "Cybersecurity CTF Toolkit",
    description:
      "Scripts for CTF work: packet capture triage, a handful of cipher solvers, and small utilities for the repetitive phases that always slow you down.",
    tags: ["Python", "Networking", "Cryptography"],
    href: "https://github.com/ahammed-shihab",
  },
  {
    title: "AI Assistant Experiments",
    description:
      "Local-first LLM experiments with Ollama and Open WebUI — prompt tooling and a private assistant that never sends a token off the machine.",
    tags: ["Ollama", "Python", "Local models"],
    href: "https://github.com/ahammed-shihab",
  },
];

export default function Projects() {
  return (
    <section id="work" className="border-t border-line">
      <div className="shell grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <SectionLabel index="03" title="Selected work" />
        </div>

        <div className="lg:col-span-9">
          <Reveal>
            <p className="mb-12 max-w-[52ch] text-[15px] leading-relaxed text-fg-2">
              Small, deliberate projects rather than a wall of half-finished
              repositories. Each one started from a question I could not answer
              from documentation alone.
            </p>
          </Reveal>

          <ol className="border-t border-line">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={i * 70}>
                <li>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid grid-cols-1 items-baseline gap-x-8 gap-y-4 border-b border-line py-9 transition-colors duration-300 md:grid-cols-12 md:py-10"
                  >
                    <span className="font-mono text-[11px] tracking-[0.18em] text-fg-3 transition-colors duration-300 group-hover:text-accent md:col-span-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="md:col-span-8">
                      <h3 className="flex items-center gap-3 text-[clamp(1.35rem,2.6vw,1.85rem)] font-medium leading-tight tracking-[-0.025em] text-fg">
                        <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                          {project.title}
                        </span>
                        <span
                          className="mt-1 h-px w-0 bg-accent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-8"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="mt-3 max-w-[58ch] text-[14px] leading-relaxed text-fg-3 transition-colors duration-300 group-hover:text-fg-2">
                        {project.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-3"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-3 md:justify-self-end">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-fg-3 transition-colors duration-300 group-hover:text-accent">
                        GitHub
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        >
                          <path d="M7 17 17 7M8 7h9v9" />
                        </svg>
                      </span>
                    </div>
                  </a>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={80}>
            <a
              href="https://github.com/ahammed-shihab"
              target="_blank"
              rel="noreferrer"
              className="group mt-10 inline-flex items-center gap-2 text-[13px] text-fg-3 transition-colors hover:text-fg"
            >
              <span className="link-underline">Everything else on GitHub</span>
              <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                →
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
