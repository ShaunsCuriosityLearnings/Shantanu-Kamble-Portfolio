"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { BsArrowRight } from "react-icons/bs";
import { FiDownload, FiMapPin } from "react-icons/fi";

interface RedesignHeroProps {
  headingFontClass: string;
  scriptFontClass: string;
}

export default function RedesignHero({
  headingFontClass,
  scriptFontClass,
}: RedesignHeroProps) {
  const capabilities = [
    "Full-Stack Web Engineering (Next.js, MERN)",
    "AI Agents & WhatsApp Automation",
    "Performance Marketing (Meta, Google, LinkedIn)",
    "Conversion-Focused Product UI/UX",
  ];

  return (
    <section className="relative w-full overflow-hidden border-b border-zinc-900">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16 relative">
        {/* SUBTLE EDITORIAL WATERMARK */}
        <div className="absolute inset-x-0 top-2 select-none pointer-events-none flex justify-center z-0 overflow-hidden">
          <span
            className={`${headingFontClass} text-[20vw] sm:text-[15vw] lg:text-[13vw] leading-none tracking-tight font-black text-zinc-900/75`}
          >
            PORTFOLIO
          </span>
        </div>

        {/* HERO CONTENT GRID */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[460px] pt-4">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-4 text-left order-2 lg:order-1"
          >
            <p
              className={`${scriptFontClass} text-3xl sm:text-4xl text-red-500 tracking-wide`}
            >
              Hello, I&apos;m
            </p>

            <div className="space-y-1.5">
              <h1
                className={`${headingFontClass} text-5xl sm:text-6xl xl:text-7xl font-extrabold uppercase tracking-tight text-white leading-none`}
              >
                Shantanu
              </h1>
              <h2
                className={`${headingFontClass} text-2xl sm:text-3xl font-bold uppercase tracking-wide text-zinc-300 leading-tight`}
              >
                Software &amp; AI Developer
              </h2>
            </div>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-md">
              Full-stack engineer and performance marketer. I build production
              web platforms, automated lead-qualification systems, and paid
              acquisition funnels—with ₹20L+ in tracked ad spend across FinTech,
              UAE ReCommerce, and B2B expos.
            </p>

            <div className="pt-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-[#111114] text-xs font-semibold uppercase tracking-wider text-zinc-300">
                <FiMapPin className="text-red-500 text-sm" />
                <span>Based in India</span>
              </div>
            </div>
          </motion.div>

          {/* CENTER COLUMN: EDITORIAL PORTRAIT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-4 relative flex justify-center items-end order-1 lg:order-2 mt-10 sm:mt-8 lg:mt-0"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px] aspect-[3/4] rounded-2xl overflow-hidden border border-zinc-800 bg-[#111114] shadow-2xl group">
              <Image
                src="/shantanu-hero.jpg"
                alt="Shantanu Kamble"
                fill
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 340px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090b] via-[#09090b]/60 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-4 space-y-6 text-left order-3"
          >
            <p className="text-sm sm:text-base text-zinc-200 font-medium leading-relaxed">
              From shipping scalable Next.js applications to managing
              high-intent ad funnels, I bridge engineering and revenue growth.
            </p>

            <div className="space-y-3 pt-4 border-t border-zinc-800/80">
              {capabilities.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-red-500 font-bold text-sm leading-6 shrink-0">
                    +
                  </span>
                  <span className="text-zinc-200 text-sm font-medium leading-6">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-xs tracking-wider uppercase transition-colors"
              >
                <span>Explore Projects</span>
                <BsArrowRight className="text-sm" />
              </Link>

              <a
                href="/Shantanu%20Kamble%20Resume_2026-2025.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-zinc-800 bg-[#111114] hover:border-zinc-700 hover:bg-zinc-900 text-zinc-200 hover:text-white font-semibold text-xs tracking-wider uppercase transition-colors"
              >
                <FiDownload className="text-sm text-red-500" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
