import Reveal from "@/components/reveal";
import SectionLabel from "@/components/section-label";
import CopyEmail from "@/components/copy-email";

const EMAIL = "ahammedshihab15@gmail.com";

const links = [
  {
    label: "GitHub",
    handle: "ahammed-shihab",
    href: "https://github.com/ahammed-shihab",
  },
  {
    label: "LinkedIn",
    handle: "shihab-ahammed",
    href: "https://www.linkedin.com/in/shihab-ahammed/",
  },
  {
    label: "Instagram",
    handle: "@_laz_yyyy__",
    href: "https://www.instagram.com/_laz_yyyy__/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="shell grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <SectionLabel index="06" title="Contact" />
        </div>

        <div className="lg:col-span-9">
          <Reveal>
            <h2 className="display max-w-[18ch] text-[clamp(2.5rem,6vw,4.25rem)] text-fg">
              Let&apos;s build something that{" "}
              <span className="italic text-accent-soft">holds up</span>.
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-7 max-w-[48ch] text-[15.5px] leading-relaxed text-fg-2">
              Open to internships, freelance work, and anyone who wants to argue
              about Linux, packet captures, or why the config file is never the
              problem — until it is.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-14 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-3 text-[clamp(1.1rem,3vw,1.65rem)] font-medium tracking-[-0.02em] text-fg"
              >
                <span className="link-underline break-all">{EMAIL}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-fg-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
              <CopyEmail email={EMAIL} />
            </div>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-10 border-t border-line">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-4 border-b border-line py-4"
                  >
                    <span className="eyebrow transition-colors duration-300 group-hover:text-accent">
                      {link.label}
                    </span>
                    <span className="flex items-center gap-3 text-[13.5px] text-fg-2 transition-colors duration-300 group-hover:text-fg">
                      {link.handle}
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-fg-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      >
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-3">
              Dhaka, Bangladesh · GMT+6 · Usually replies within a day
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
