import Reveal from "@/components/reveal";
import SectionLabel from "@/components/section-label";

const entries = [
  {
    period: "Ongoing",
    title: "B.Sc. in Computer Science & Engineering",
    org: "Southeast University",
    location: "Dhaka, Bangladesh",
    body: "Foundations in data structures, algorithms, operating systems, and software engineering, with cybersecurity and Linux taken on as a parallel specialism.",
    current: true,
  },
  {
    period: "Part-time",
    title: "ICT Tutor",
    org: "Freelance",
    location: "Dhaka, Bangladesh",
    body: "Taught ICT and introductory programming one-to-one — mostly helping students get past the point where syntax stops being the hard part.",
    current: false,
  },
];

const selfDirected = [
  "Linux administration",
  "CTF practice",
  "Networking fundamentals",
  "Local AI",
];

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line">
      <div className="shell grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <SectionLabel index="04" title="Experience" />
        </div>

        <div className="lg:col-span-9">
          <ol className="border-t border-line">
            {entries.map((entry, i) => (
              <Reveal key={entry.title} delay={i * 70}>
                <li className="grid grid-cols-1 gap-x-8 gap-y-4 border-b border-line py-9 md:grid-cols-12 md:py-10">
                  <div className="md:col-span-3">
                    <span
                      className={`eyebrow ${
                        entry.current ? "text-accent" : ""
                      }`}
                    >
                      {entry.period}
                    </span>
                  </div>

                  <div className="md:col-span-9">
                    <h3 className="text-[clamp(1.15rem,2vw,1.4rem)] font-medium leading-snug tracking-[-0.02em] text-fg">
                      {entry.title}
                    </h3>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-fg-2">
                      <span>{entry.org}</span>
                      <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden="true" />
                      <span className="text-fg-3">{entry.location}</span>
                    </p>
                    <p className="mt-4 max-w-[62ch] text-[14px] leading-relaxed text-fg-3">
                      {entry.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={60}>
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-[150px_1fr]">
              <span className="eyebrow pt-1">Self-directed</span>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {selfDirected.map((item) => (
                  <span key={item} className="text-[14px] text-fg-3">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
