"use client";

import React from "react";
import { motion } from "framer-motion";
import { skillsData } from "@/lib/data";

interface RedesignSkillsProps {
  headingFontClass: string;
}

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.02 * index,
      duration: 0.35,
    },
  }),
};

export default function RedesignSkills({
  headingFontClass,
}: RedesignSkillsProps) {
  return (
    <section id="skills" className="w-full py-12 lg:py-14 border-b border-zinc-900">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
        <span className="text-xs uppercase tracking-widest text-red-500 font-bold">
          CORE CAPABILITIES
        </span>
        <h2
          className={`${headingFontClass} text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-1`}
        >
          Technical & Growth Stack
        </h2>
      </div>

      {/* STAGGERED ANIMATED SKILL BADGES */}
      <div className="flex flex-wrap justify-center gap-2.5 max-w-5xl mx-auto">
        {skillsData.map((skill, index) => (
          <motion.div
            key={index}
            variants={fadeInAnimationVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            custom={index}
            whileHover={{ scale: 1.03, y: -1 }}
            className="group relative px-3.5 py-2 rounded-full border border-zinc-800 bg-[#111114] hover:border-red-500/40 hover:bg-zinc-900 text-zinc-200 hover:text-white transition-colors duration-200 cursor-default flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/70 group-hover:bg-red-400 transition-colors" />
            <span className="text-xs font-mono font-medium tracking-wide uppercase">
              {skill}
            </span>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}
