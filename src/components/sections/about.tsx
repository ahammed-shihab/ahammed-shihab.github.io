import Reveal from "@/components/reveal";
import SectionLabel from "@/components/section-label";

const now = [
  "Coursework in data structures, algorithms, and operating systems",
  "CTF tooling and network analysis scripts",
  "Local LLMs for a private, offline assistant",
];

const outside = [
  "Tutoring students in ICT and programming fundamentals",
  "Ricing Arch Linux until the config finally feels right",
  "Co-op games, mechanical keyboards, and good coffee",
];

const principles = [
  {
    n: "01",
    title: "Read the source",
    body: "Documentation lies and blog posts go stale. The implementation is the only thing that is actually true.",
  },
  {
    n: "02",
    title: "Measure, then guess",
    body: "Profile before optimising. Most performance problems are not where instinct says they are.",
  },
  {
    n: "03",
    title: "Boring by default",
    body: "The secure choice is usually the simple one. Fewer moving parts means fewer ways in.",
  },
];

export default function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="shell grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <SectionLabel index="01" title="About" />
        </div>

        <div className="lg:col-span-9">
          <Reveal>
            <p className="max-w-[58ch] text-[clamp(1.2rem,2.1vw,1.6rem)] leading-[1.55] tracking-[-0.01em] text-fg">
              I&apos;m a computer science student at Southeast University in
              Dhaka. My interest started with one basic question — how does a
              system actually work — and it turned into Linux, networking, and a
              habit of taking things apart to see what holds them together.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-x-10 gap-y-12 border-t border-line pt-10 sm:grid-cols-2">
            <Reveal delay={60}>
              <h3 className="eyebrow">Right now</h3>
              <ul className="mt-5 space-y-0">
                {now.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-line py-3.5 text-[14.5px] leading-relaxed text-fg-2 last:border-0"
                  >
                    <span className="mt-[0.6em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <h3 className="eyebrow">Off the clock</h3>
              <ul className="mt-5 space-y-0">
                {outside.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-line py-3.5 text-[14.5px] leading-relaxed text-fg-2 last:border-0"
                  >
                    <span className="mt-[0.6em] h-px w-3 shrink-0 bg-line-strong" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Principles */}
          <div className="mt-16">
            <Reveal>
              <h3 className="eyebrow mb-8">How I work</h3>
            </Reveal>
            <div className="grid gap-px border-y border-line bg-line sm:grid-cols-3">
              {principles.map((p, i) => (
                <Reveal key={p.n} delay={i * 80}>
                  <div className="h-full bg-bg p-6 sm:p-7">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-accent">
                      {p.n}
                    </span>
                    <h4 className="mt-4 text-[15px] font-medium tracking-[-0.01em] text-fg">
                      {p.title}
                    </h4>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-fg-3">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
