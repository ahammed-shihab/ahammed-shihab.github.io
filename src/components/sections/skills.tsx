import Reveal from "@/components/reveal";
import SectionLabel from "@/components/section-label";

const rows = [
  {
    category: "Languages",
    items: ["C++", "Python", "JavaScript", "TypeScript", "Java", "SQL"],
  },
  {
    category: "Web",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    category: "Security",
    items: ["Networking", "Wireshark", "Nmap", "Burp Suite", "OWASP Top 10", "CTF"],
  },
  {
    category: "Systems",
    items: ["Arch Linux", "Fedora", "Kali Linux", "Bash", "Git", "Docker"],
  },
  {
    category: "AI & tooling",
    items: ["Ollama", "Open WebUI", "Local LLMs", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line">
      <div className="shell grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <SectionLabel index="02" title="Toolkit" />
        </div>

        <div className="lg:col-span-9">
          <Reveal>
            <p className="mb-12 max-w-[52ch] text-[15px] leading-relaxed text-fg-2">
              The stack I reach for. None of it is exotic — the point is to know
              a small set of tools deeply enough that they stop getting in the way.
            </p>
          </Reveal>

          <ul className="border-t border-line">
            {rows.map((row, i) => (
              <Reveal key={row.category} delay={i * 60}>
                <li className="group grid grid-cols-1 gap-x-8 gap-y-3 border-b border-line py-6 transition-colors duration-300 hover:bg-surface/50 sm:grid-cols-[150px_1fr] sm:py-7">
                  <span className="eyebrow pt-1 transition-colors duration-300 group-hover:text-accent">
                    {row.category}
                  </span>
                  <div className="flex flex-wrap gap-x-7 gap-y-2">
                    {row.items.map((item) => (
                      <span
                        key={item}
                        className="text-[14.5px] tracking-[-0.005em] text-fg-2 transition-colors duration-300 group-hover:text-fg"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
