"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type CtaButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
};

export function CtaButton({
  children,
  href = "#cta",
  className = "",
}: CtaButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const isExternal = href.startsWith("http");

  return (
    <motion.a
      href={href}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`inline-flex items-center justify-center rounded-full bg-zinc-900 px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-sm transition-colors hover:bg-zinc-800 ${className}`}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              boxShadow: [
                "0 1px 2px rgba(0,0,0,0.06)",
                "0 8px 24px rgba(0,0,0,0.12)",
                "0 1px 2px rgba(0,0,0,0.06)",
              ],
            }
      }
      transition={
        prefersReducedMotion
          ? undefined
          : { boxShadow: { duration: 2.8, repeat: Infinity, ease: "easeInOut" } }
      }
    >
      {children}
    </motion.a>
  );
}
