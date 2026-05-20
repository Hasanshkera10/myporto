"use client";

import { motion } from "framer-motion";

const lines = ["Premium digital", "presence for", "ambitious brands."];

export function AnimatedHeroTitle({ id }: { id?: string }) {
  return (
    <h1
      id={id}
      className="text-balance font-display text-[clamp(3.2rem,15vw,10.25rem)] leading-[0.88] tracking-[-0.02em] md:leading-[0.86] md:tracking-[-0.03em]"
    >
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-2">
          <motion.span
            className="block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.18 + index * 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
