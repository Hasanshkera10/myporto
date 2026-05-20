"use client";

import { motion } from "framer-motion";

type AnimatedSkillCloudProps = {
  skills: string[];
};

export function AnimatedSkillCloud({ skills }: AnimatedSkillCloudProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px", amount: 0.25 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.035,
          },
        },
      }}
      className="flex flex-wrap gap-3"
    >
      {skills.map((skill) => (
        <motion.span
          key={skill}
          variants={{
            hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)" },
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -3 }}
          className="rounded-full border border-ink/12 bg-white/55 px-4 py-2 text-sm text-ink/72"
        >
          {skill}
        </motion.span>
      ))}
    </motion.div>
  );
}
