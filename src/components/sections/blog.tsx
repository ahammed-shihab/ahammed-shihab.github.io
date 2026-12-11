import Reveal from "@/components/reveal";
import SectionLabel from "@/components/section-label";

const posts = [
  {
    category: "Linux",
    title: "Ricing Arch Linux without breaking it",
    excerpt:
      "Dotfiles, window managers, and the difference between a setup that looks good in a screenshot and one that survives an update.",
    status: "Draft",
  },
  {
    category: "Security",
    title: "Reading a packet capture like a story",
    excerpt:
      "What Wireshark actually shows you, and how to spot misconfigurations from traffic alone.",
    status: "Draft",
  },
  {
    category: "AI",
    title: "Running local LLMs on modest hardware",
    excerpt:
      "Getting Ollama and Open WebUI to be useful on the machine you already own, without a GPU budget.",
    status: "Planned",
  },
];

export default function Blog() {
  return (
    <section id="writing" className="border-t border-line">
      <div className="shell grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <SectionLabel index="05" title="Writing" />
        </div>

        <div className="lg:col-span-9">
          <Reveal>
            <p className="mb-12 max-w-[52ch] text-[15px] leading-relaxed text-fg-2">
              Notes I write when something takes long enough to be worth
              remembering. Nothing published yet — these are in progress.
            </p>
          </Reveal>

          <ul className="border-t border-line">
            {posts.map((post, i) => (
              <Reveal key={post.title} delay={i * 70}>
                <li>
                  <div className="group grid grid-cols-1 gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-12">
                    <div className="md:col-span-2">
                      <span className="eyebrow transition-colors duration-300 group-hover:text-accent">
                        {post.category}
                      </span>
                    </div>

                    <div className="md:col-span-8">
                      <h3 className="text-[1.1rem] font-medium leading-snug tracking-[-0.02em] text-fg">
                        {post.title}
                      </h3>
                      <p className="mt-2 max-w-[58ch] text-[13.5px] leading-relaxed text-fg-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="md:col-span-2 md:text-right">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-3">
                        <span className="h-1 w-1 rounded-full bg-fg-3" aria-hidden="true" />
                        {post.status}
                      </span>
                    </div>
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
