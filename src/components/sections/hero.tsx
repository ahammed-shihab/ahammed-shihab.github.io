import Image from "next/image";
import Reveal from "@/components/reveal";
import LocalClock from "@/components/local-clock";

const facts = [
  { label: "Currently", value: "B.Sc. CSE — Southeast University" },
  { label: "Focus", value: "Network security & Linux systems" },
  { label: "Tooling", value: "C++ · Python · Arch" },
  { label: "Based in", value: "Dhaka, Bangladesh" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-0 md:pt-40">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-dots" />
        <div className="absolute left-1/2 top-[-22rem] h-[34rem] w-[62rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,90,46,0.13),transparent)] blur-2xl" />
      </div>

      <div className="shell">
        <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-12 lg:gap-10">
          {/* ── Text column ── */}
          <div className="lg:col-span-7">
            <Reveal delay={0}>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  <span className="eyebrow text-fg-2">Open to internships</span>
                </span>
                <span className="eyebrow">
                  Dhaka, BD · <LocalClock /> local
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display mt-8 text-[clamp(3.5rem,10.5vw,8.25rem)] text-fg">
                <span className="block">Shihab</span>
                <span className="block italic">
                  Ahammed<span className="text-accent">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-9 max-w-[46ch] text-[17px] leading-[1.7] text-fg-2 md:text-[19px]">
                Computer science student working where security meets systems. I
                care about how networks are built and how they break — and about
                writing software that stays simple, fast, and hard to take down.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-3 text-[14px] font-medium text-fg"
                >
                  <span className="link-underline">View selected work</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-line-strong transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>

                <a
                  href="mailto:ahammedshihab15@gmail.com"
                  className="link-underline text-[14px] text-fg-3 transition-colors hover:text-fg-2"
                >
                  ahammedshihab15@gmail.com
                </a>
              </div>
            </Reveal>
          </div>

          {/* ── Portrait column ── */}
          <Reveal delay={200} className="lg:col-span-5 lg:justify-self-end lg:pb-2">
            <figure className="w-full max-w-[340px]">
              <div className="relative">
                {/* offset frame */}
                <div
                  className="absolute -inset-2 rounded-[3px] border border-line"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
                  <Image
                    src="/profile.jpg"
                    alt="Portrait of Shihab Ahammed"
                    fill
                    priority
                    sizes="(max-width: 1024px) 340px, 340px"
                    className="object-cover grayscale transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] hover:grayscale-0"
                  />
                </div>
              </div>
              <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line pt-3">
                <span className="eyebrow">Dhaka, Bangladesh</span>
                <span className="eyebrow text-fg-3/60">23.81°N · 90.41°E</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* ── Fact strip ── */}
        <Reveal delay={120} className="mt-20 md:mt-28">
          <dl className="grid grid-cols-1 gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact, i) => (
              <div
                key={fact.label}
                className={`bg-bg py-6 pr-6 sm:py-7 ${i === 0 ? "" : "sm:px-6"}`}
              >
                <dt className="eyebrow">{fact.label}</dt>
                <dd className="mt-3 text-[14px] leading-snug text-fg-2">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
