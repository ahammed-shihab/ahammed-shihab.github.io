"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TypewriterEffectProps {
  words: {
    text: string;
    className?: string;
  }[];
  className?: string;
  cursorClassName?: string;
}

export function TypewriterEffect({
  words,
  className,
  cursorClassName,
}: TypewriterEffectProps) {
  // flatten all chars with word metadata
  const allChars = words.flatMap((word, wi) => [
    ...word.text.split("").map((char, ci) => ({
      char,
      className: word.className,
      key: `${wi}-${ci}`,
    })),
    // add a space after each word except the last
    ...(wi < words.length - 1
      ? [{ char: "\u00A0", className: undefined, key: `${wi}-space` }]
      : []),
  ]);

  return (
    <div className={cn("flex items-center flex-wrap", className)}>
      {allChars.map((item, i) => (
        <motion.span
          key={item.key}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            delay: i * 0.055,
            ease: [0.25, 1, 0.5, 1],
          }}
          className={cn("inline-block", item.className)}
        >
          {item.char}
        </motion.span>
      ))}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          ease: "linear",
          delay: allChars.length * 0.055 + 0.2,
        }}
        className={cn(
          "inline-block w-[2px] h-[1em] ml-1 rounded-sm bg-current align-middle",
          cursorClassName
        )}
      />
    </div>
  );
}

interface TypewriterEffectSmoothProps {
  words: {
    text: string;
    className?: string;
  }[];
  className?: string;
  cursorClassName?: string;
}

export function TypewriterEffectSmooth({
  words,
  className,
  cursorClassName,
}: TypewriterEffectSmoothProps) {
  const fullText = words
    .map((w) => w.text)
    .join(" ");

  const [displayText, setDisplayText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const currentWord = words[wordIndex]?.text ?? "";

    if (!isDeleting && charIndex <= currentWord.length) {
      setDisplayText(currentWord.slice(0, charIndex));
      timeoutRef.current = setTimeout(() => setCharIndex((c) => c + 1), 80);
    } else if (!isDeleting && charIndex > currentWord.length) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charIndex >= 0) {
      setDisplayText(currentWord.slice(0, charIndex));
      timeoutRef.current = setTimeout(() => setCharIndex((c) => c - 1), 45);
    } else if (isDeleting && charIndex < 0) {
      setIsDeleting(false);
      setWordIndex((wi) => (wi + 1) % words.length);
      setCharIndex(0);
    }

    return () => clearTimeout(timeoutRef.current);
  }, [charIndex, isDeleting, wordIndex, words]);

  // figure out the className for current word
  const currentClassName = words[wordIndex]?.className;

  return (
    <span className={cn("inline-flex items-center", className)}>
      <span className={currentClassName}>{displayText}</span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
        className={cn(
          "inline-block w-[2px] h-[0.9em] ml-0.5 rounded-sm align-middle",
          currentClassName ?? "bg-current",
          cursorClassName
        )}
      />
    </span>
  );
}
