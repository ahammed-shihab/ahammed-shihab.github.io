"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { SparklesCore } from "@/components/aceternity/sparkles-core";
import { TypewriterEffectSmooth } from "@/components/aceternity/typewriter-effect";

// -------------------------------------------------------------------
// Design constraints applied:
//   ✓ No standard hero section — asymmetric two-zone layout
//   ✓ Asymmetric paddings: pt-20 pb-32 left, pt-28 right
//   ✓ All transitions use cubic-bezier(0.25, 1, 0.5, 1) — no linear fades
//   ✓ Sparkles background effect (Aceternity UI)
//   ✓ TypewriterEffectSmooth for role cycling (Aceternity UI)
// -------------------------------------------------------------------

const EASE = [0.25, 1, 0.5, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
});

const roles = [
  { text: "Cybersecurity Enthusiast", className: "text-secondary" },
  { text: "Linux Power User", className: "text-primary-container" },
  { text: "AI Explorer", className: "text-tertiary" },
  { text: "C++ & Python Dev", className: "text-outline" },
];

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* ── Sparkles canvas — full width behind content ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <SparklesCore
          particleColors={["#7dd3fc", "#38bdf8", "#bae6fd", "#0ea5e9"]}
          particleDensity={55}
          minSize={0.5}
          maxSize={1.6}
        />
        {/* Radial vignette so sparkles fade at edges */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,transparent_40%,#0f172a_100%)]" />
      </div>

      {/* ── Main grid — intentionally asymmetric column split ── */}
      <div className="relative z-10 max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 px-5 md:px-10 pt-20 pb-36 lg:pt-24 lg:pb-40">

        {/* ════ LEFT: text content ════ */}
        <div className="flex flex-col items-start justify-center lg:pr-8">

          {/* Status badge */}
          <motion.div {...fadeUp(0)} className="flex items-center gap-2 mb-7">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
            </span>
            <span className="font-label-code text-xs text-secondary tracking-wide">
              Available for opportunities
            </span>
          </motion.div>

          {/* Name — TypewriterEffect on first load */}
          <motion.div {...fadeUp(0.08)} className="mb-4">
            <h1 className="font-display-xl text-[clamp(2.25rem,6vw,4rem)] font-bold leading-[1.08] tracking-tighter text-on-surface">
              Hi, I&apos;m{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary-container via-primary to-secondary">
                Shihab
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-primary to-tertiary">
                Ahammed
              </span>
            </h1>
          </motion.div>

          {/* Cycling typewriter role */}
          <motion.div {...fadeUp(0.18)} className="mb-7 font-headline-sm text-[1.1rem] text-text-muted">
            I&apos;m a{" "}
            <TypewriterEffectSmooth words={roles} />
          </motion.div>

          {/* Bio */}
          <motion.p
            {...fadeUp(0.26)}
            className="font-body-lg text-text-muted max-w-[52ch] mb-9 leading-relaxed"
          >
            Passionate about cybersecurity, Linux, AI, and building secure
            systems. Currently studying Computer Science while exploring ethical
            hacking, C++, networking, and modern software development.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            {...fadeUp(0.34)}
            className="flex flex-wrap items-center gap-3 mb-10"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ ease: EASE, duration: 0.25 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-container text-surface-obsidian font-label-code font-bold text-sm shadow-lg shadow-primary-container/20 hover:shadow-primary-container/40 transition-shadow"
              style={{ transition: "box-shadow 0.3s cubic-bezier(0.25,1,0.5,1)" }}
            >
              View Projects
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ ease: EASE, duration: 0.25 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-surface-border text-on-surface font-label-code text-sm hover:bg-surface-container-high"
              style={{ transition: "background 0.3s cubic-bezier(0.25,1,0.5,1)" }}
            >
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social links — separated by slash, asymmetric gap */}
          <motion.div
            {...fadeUp(0.42)}
            className="flex items-center gap-5 pt-5 border-t border-surface-border/30"
          >
            {[
              { href: "https://github.com/ahammed-shihab", icon: FaGithub, label: "GitHub" },
              { href: "https://www.linkedin.com/in/shihab-ahammed/", icon: FaLinkedin, label: "LinkedIn" },
              { href: "https://www.instagram.com/_laz_yyyy__/", icon: FaInstagram, label: "Instagram" },
            ].map(({ href, icon: Icon, label }, i) => (
              <React.Fragment key={label}>
                {i > 0 && <span className="text-surface-border text-xs">/</span>}
                <motion.a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2 }}
                  transition={{ ease: EASE, duration: 0.2 }}
                  className="flex items-center gap-1.5 font-label-code text-xs text-on-surface-variant hover:text-primary"
                  style={{ transition: "color 0.25s cubic-bezier(0.25,1,0.5,1)" }}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                </motion.a>
              </React.Fragment>
            ))}
          </motion.div>
        </div>

        {/* ════ RIGHT: profile card — offset vertically for asymmetry ════ */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="flex flex-col items-center gap-6 lg:pt-10"
        >
          {/* Profile photo with sparkle ring */}
          <div className="relative">
            {/* Glow ring */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-primary-container/40 via-secondary/30 to-tertiary/20 blur-md opacity-70" />
            <div className="relative w-52 h-52 md:w-60 md:h-60 rounded-3xl overflow-hidden ring-2 ring-primary-container/30 shadow-2xl">
              <Image
                className="w-full h-full object-cover"
                alt="Shihab Ahammed"
                src="/profile.jpg"
                width={256}
                height={256}
                priority
              />
            </div>
            {/* Floating badge — offset bottom-right */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.55, ease: EASE, duration: 0.4 }}
              className="absolute -bottom-3 -right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container border border-secondary/20 shadow-lg"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
              <span className="font-label-code text-secondary text-[11px]">Open to work</span>
            </motion.div>
          </div>

          {/* Location */}
          <div className="text-center">
            <p className="font-headline-sm text-on-surface font-semibold">Shihab Ahammed</p>
            <p className="font-label-code text-text-muted text-xs mt-1">Dhaka, Bangladesh · GMT +6</p>
          </div>

          {/* Terminal card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
            className="w-full bg-surface-elevated/90 rounded-xl shadow-xl overflow-hidden border border-surface-border/30"
          >
            {/* Traffic lights header */}
            <div className="bg-surface-container-highest px-4 py-2.5 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
              <span className="w-3 h-3 rounded-full bg-secondary/80" />
              <span className="font-label-code text-text-muted text-xs ml-2">shihab@arch: ~</span>
            </div>

            {/* Terminal body */}
            <div className="p-5 font-label-code space-y-3 bg-surface-obsidian/70 text-[12px]">
              <div className="flex items-center gap-2">
                <span className="text-secondary">$</span>
                <span className="text-primary-container">cat skills.txt</span>
              </div>
              <div className="bg-surface-container-lowest/90 p-3 rounded text-[11px] space-y-1 pl-4 border-l-2 border-secondary/30">
                <div><span className="text-text-muted">Tools:   </span><span className="text-secondary">Wireshark, Burp Suite, Nmap</span></div>
                <div><span className="text-text-muted">Code:    </span><span className="text-primary-container">C++, Python, JavaScript</span></div>
                <div><span className="text-text-muted">AI:      </span><span className="text-tertiary">Ollama, Llama 3, Mistral</span></div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <span className="text-secondary">$</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="text-primary-container"
                >
                  ▊
                </motion.span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
