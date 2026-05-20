"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light";
};

export function MagneticButton({
  href,
  children,
  variant = "dark",
}: MagneticButtonProps) {
  const classes =
    variant === "dark"
      ? "bg-ink text-paper hover:bg-graphite"
      : "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper";

  return (
    <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
      <Link
        href={href}
        className={`inline-flex h-12 w-full items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors sm:w-auto sm:px-6 ${classes}`}
      >
        {children}
      </Link>
    </motion.div>
  );
}
