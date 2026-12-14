"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "@/lib/data";
import Image from "next/image";
import {
  BsArrowUpRight,
  BsX,
  BsChevronLeft,
  BsChevronRight,
} from "react-icons/bs";
import { FiExternalLink, FiGlobe } from "react-icons/fi";

interface RedesignProjectsProps {
  headingFontClass: string;
}

type ProjectItem = (typeof projectsData)[number];

export default function RedesignProjects({
  headingFontClass,
}: RedesignProjectsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const modalViewportRef = useRef<HTMLDivElement>(null);
  const [modalScale, setModalScale] = useState(1);
  const [viewportDimensions, setViewportDimensions] = useState({ width: 1280, height: 800 });

  const scrollByCard = useCallback((direction: "prev" | "next") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const firstCard = container.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : 360;

    if (direction === "next") {
      const atEnd =
        container.scrollLeft + container.clientWidth >= container.scrollWidth - 16;
      if (atEnd) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (container.scrollLeft <= 16) {
        container.scrollTo({ left: container.scrollWidth, behavior: "smooth" });
      } else {
        container.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  }, []);

  // Gentle auto-scroll across the full-width cards strip
  useEffect(() => {
    if (isPaused || activeModalProject) return;

    const timer = setInterval(() => {
      scrollByCard("next");
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused, activeModalProject, scrollByCard]);

  // Responsive desktop mode scaling calculation
  useEffect(() => {
    const updateDimensions = () => {
      if (modalViewportRef.current) {
        const width = modalViewportRef.current.clientWidth || window.innerWidth;
        const height = modalViewportRef.current.clientHeight || window.innerHeight * 0.85;
        const scale = width < 1280 ? width / 1280 : 1;
        setModalScale(scale);
        setViewportDimensions({ width, height });
      }
    };

    updateDimensions();
    const timer = setTimeout(updateDimensions, 60);
    window.addEventListener("resize", updateDimensions);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateDimensions);
    };
  }, [activeModalProject]);

  // Keyboard navigation & Esc to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeModalProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeModalProject]);

  return (
    <section id="projects" className="w-full py-12 lg:py-16 border-b border-zinc-900">
      {/* ALIGNED SECTION HEADER */}
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-3">
          <div>
            <span className="text-xs uppercase tracking-widest text-red-500 font-bold">
              SELECTED PROJECTS
            </span>
            <h2
              className={`${headingFontClass} text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-1`}
            >
              Production Systems &amp; Web Apps
            </h2>
          </div>

          {/* CONTROLS & COUNT */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-zinc-400">
              {projectsData.length} Live Builds • Scroll or drag →
            </span>
            <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                title="Scroll left"
                aria-label="Scroll projects left"
              >
                <BsChevronLeft className="text-xs" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                title="Scroll right"
                aria-label="Scroll projects right"
              >
                <BsChevronRight className="text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH HORIZONTAL CARDS STRIP (PEEKING NEXT CARD) */}
      <div
        className="relative w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div
          ref={scrollContainerRef}
          className="grid grid-flow-col grid-rows-2 auto-cols-[68vw] sm:flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth px-4 sm:px-6 lg:px-8 pb-2 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {projectsData.map((project, index) => {
            const numStr = String(index + 1).padStart(2, "0");
            const isFeatured = index < 4;

            return (
              <div
                key={project.title}
                onClick={() => setActiveModalProject(project)}
                className={`group shrink-0 snap-start w-full sm:w-[44vw] md:w-[31vw] lg:w-[23.5vw] xl:w-[21vw] flex flex-col justify-between rounded-xl border ${
                  isFeatured
                    ? "border-zinc-700/80 bg-[#111114]"
                    : "border-zinc-800/90 bg-[#111114]"
                } p-3 sm:p-4 transition-colors duration-200 hover:border-red-500/50 overflow-hidden cursor-pointer`}
              >
                {/* IMAGE PREVIEW */}
                <div className="relative w-full h-28 sm:h-40 md:h-44 rounded-lg overflow-hidden mb-2.5 sm:mb-3 bg-zinc-900 border border-white/10 group-hover:border-red-500/50 transition-colors">
                  {project.imageUrl ? (
                    <>
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 24vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-40 group-hover:opacity-20 transition-opacity" />
                    </>
                  ) : (
                    <div className="w-full h-full bg-zinc-950 flex flex-col items-center justify-center p-4 text-center">
                      <FiGlobe className="text-2xl text-red-500/70 mb-2" />
                      <span className="text-xs font-mono font-semibold text-zinc-200 truncate max-w-full">
                        {project.title}
                      </span>
                      <span className="text-xs font-mono text-zinc-400 mt-0.5">
                        Click to preview live site
                      </span>
                    </div>
                  )}

                  {/* Top badges */}
                  <div className="absolute top-2 left-2 z-10">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-white/10 text-red-400">
                      {numStr}
                    </span>
                  </div>

                  <span className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-white flex items-center justify-center text-xs opacity-85 group-hover:opacity-100 transition-transform duration-200 group-hover:scale-105">
                    <BsArrowUpRight />
                  </span>

                  {/* Bottom link preview indicator */}
                  <div className="absolute bottom-2 right-2 z-10 text-xs font-mono font-medium px-2 py-0.5 rounded bg-black/85 backdrop-blur-md border border-white/10 text-zinc-200 group-hover:text-white transition-colors">
                    Live Site ↗
                  </div>
                </div>

                {/* CARD INFO */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-red-400 transition-colors tracking-tight line-clamp-1">
                        {project.title}
                      </h3>
                      <span className="text-xs text-red-500 font-bold shrink-0 hidden sm:inline">
                        →
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* TAGS */}
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-zinc-800/80">
                    {project.tags.slice(0, 2).map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono bg-zinc-900 text-zinc-300 border border-zinc-800 px-2 py-0.5 rounded truncate max-w-[120px] sm:max-w-none"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================= */}
      {/* QUICK IN-PORTFOLIO DESKTOP MODE WEBSITE POPUP MODAL       */}
      {/* ========================================================= */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            />

            {/* Modal Dialog (Real Desktop Resolution Browser Frame) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-[1400px] h-[90vh] bg-[#0d0d12] border border-zinc-800 rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden z-10"
            >
              {/* CLEAN BROWSER TOP BAR */}
              <div className="px-4 py-3 bg-[#14141a] border-b border-zinc-800 flex items-center justify-between gap-3 shrink-0">
                {/* Window Dots & Title */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-xs font-mono font-bold text-white hidden sm:inline ml-2 truncate max-w-[200px]">
                    {activeModalProject.title}
                  </span>
                </div>

                {/* Desktop URL Bar */}
                <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 max-w-[60%] truncate">
                  <span className="text-emerald-400">🔒</span>
                  <span className="truncate">{activeModalProject.url}</span>
                </div>

                {/* Actions: Direct Link + Close (X) */}
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeModalProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/40 text-xs font-mono font-bold transition-all"
                    title="Open live site in separate tab"
                  >
                    <span>Open Live Site</span>
                    <FiExternalLink className="text-xs" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveModalProject(null)}
                    className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-red-600 text-zinc-300 hover:text-white flex items-center justify-center text-xl transition-colors cursor-pointer"
                    title="Close preview (Esc)"
                  >
                    <BsX />
                  </button>
                </div>
              </div>

              {/* QUICK DESKTOP MODE WEBSITE VIEWPORT */}
              <div
                ref={modalViewportRef}
                className="relative flex-1 w-full h-full bg-[#070709] overflow-hidden"
              >
                {/* Instant visual fallback/backdrop so it renders with 0 wait time */}
                {activeModalProject.imageUrl && (
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={activeModalProject.imageUrl}
                      alt={activeModalProject.title}
                      fill
                      priority
                      className="object-cover object-top opacity-20 filter blur-[1px]"
                    />
                  </div>
                )}

                {/* Scaled Desktop Iframe (Ensures 100% true desktop layout on every screen) */}
                <div
                  className="relative z-10"
                  style={
                    modalScale < 1
                      ? {
                          width: "1280px",
                          height: `${Math.round(viewportDimensions.height / modalScale)}px`,
                          transform: `scale(${modalScale})`,
                          transformOrigin: "top left",
                        }
                      : {
                          width: "100%",
                          height: "100%",
                        }
                  }
                >
                  <iframe
                    src={activeModalProject.url}
                    title={activeModalProject.title}
                    loading="eager"
                    className="w-full h-full border-0 bg-white"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
