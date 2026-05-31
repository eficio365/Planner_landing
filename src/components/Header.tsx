"use client";

import { FUNDING_URL } from "@/lib/constants";
import { motion, useReducedMotion } from "framer-motion";

export function Header() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200/60 bg-stone-50/80 backdrop-blur-md"
      initial={prefersReducedMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6 md:px-8">
        <a
          href="#"
          className="font-serif text-lg font-medium tracking-tight text-zinc-900"
        >
          Eisenhower Planner
        </a>
        <a
          href={FUNDING_URL}
          {...(FUNDING_URL.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
        >
          펀딩 바로가기
        </a>
      </div>
    </motion.header>
  );
}
