"use client";

import { motion, type MotionProps } from "framer-motion";
import type { ElementType, ReactNode } from "react";

type SectionRevealProps = MotionProps & {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  variant?: "up" | "fade" | "scale";
};

export function SectionReveal({
  as = "div",
  children,
  className,
  delay = 0,
  amount = 0.2,
  variant = "up",
  ...props
}: SectionRevealProps) {
  const MotionTag = motion.create(as);
  const hidden = {
    up: { opacity: 0, y: 32, filter: "blur(10px)" },
    fade: { opacity: 0, filter: "blur(8px)" },
    scale: { opacity: 0, y: 18, scale: 0.98, filter: "blur(8px)" },
  }[variant];
  const visible = {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
  };

  return (
    <MotionTag
      initial={hidden}
      whileInView={visible}
      viewport={{ once: true, margin: "-80px", amount }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
