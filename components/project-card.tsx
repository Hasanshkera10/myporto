"use client";

import { motion } from "framer-motion";

type ProjectCardProps = {
  title: string;
  type: string;
  year: string;
  copy: string;
  stack: string[];
  imageAlt: string;
  index: number;
};

export function ProjectCard({
  title,
  type,
  year,
  copy,
  stack,
  imageAlt,
  index,
}: ProjectCardProps) {
  const palettes = [
    "from-moss/95 via-graphite to-ink",
    "from-clay/95 via-graphite to-ink",
    "from-brass/95 via-moss to-graphite",
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      whileHover={{ y: -10 }}
      className="group grid overflow-hidden rounded-[8px] border border-ink/10 bg-white shadow-sm transition-all duration-500 hover:border-ink/20 hover:shadow-soft md:grid-rows-[auto_1fr]"
    >
      <div
        className={`relative min-h-60 overflow-hidden bg-gradient-to-br ${palettes[index % palettes.length]} p-4 sm:min-h-72 sm:p-5`}
      >
        <motion.div
          className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(90deg,rgba(255,255,255,.45)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:34px_34px]"
          initial={false}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full border border-paper/20 transition-transform duration-700 group-hover:translate-x-4 group-hover:translate-y-4" />
        <div className="absolute bottom-8 left-8 h-28 w-28 rounded-full border border-brass/30 transition-transform duration-700 group-hover:-translate-x-3 group-hover:-translate-y-3" />
        <div className="relative flex h-full flex-col justify-between text-paper">
          <div className="flex items-center justify-between gap-4 text-[0.68rem] uppercase tracking-[0.18em] text-paper/70 sm:text-xs sm:tracking-[0.22em]">
            <span>Case {String(index + 1).padStart(2, "0")}</span>
            <span>{year}</span>
          </div>
          <div className="translate-y-4 transition-transform duration-700 group-hover:translate-y-0">
            <div className="mb-4 h-32 w-full border border-paper/35 bg-paper/5 p-3 backdrop-blur-sm sm:h-36">
              <div
                role="img"
                aria-label={imageAlt}
                className="grid h-full grid-cols-[1.2fr_0.8fr] gap-3"
              >
                <div className="border border-paper/25 bg-paper/10" />
                <div className="grid gap-3">
                  <div className="border border-paper/25 bg-paper/10" />
                  <div className="border border-paper/25 bg-paper/10" />
                </div>
              </div>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-paper/58">
              Image placeholder
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col p-5 sm:p-6 lg:min-h-80">
        <div className="mb-5 flex items-start justify-between gap-4 text-xs uppercase tracking-[0.18em] text-ink/50">
          <span>{type}</span>
        </div>
        <h3 className="font-display text-[2rem] leading-none text-ink sm:text-3xl">
          {title}
        </h3>
        <p className="mt-4 text-sm leading-6 text-ink/68">{copy}</p>
        <div className="mt-auto pt-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink/42">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-xs font-medium text-ink/64 transition-colors group-hover:border-ink/18 group-hover:bg-bone"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
