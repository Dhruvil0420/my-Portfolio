import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScreenshotImage from "../ScreenshotImage";

export default function ProjectHeroCarousel({ project }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const screenshots = project.screenshots || [];

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [project.id]);

  useEffect(() => {
    if (screenshots.length <= 1 || lightboxOpen) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screenshots.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [screenshots.length, lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (screenshots.length > 1 && e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
      }
      if (screenshots.length > 1 && e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % screenshots.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, screenshots.length]);

  const current = screenshots[activeIndex] || { title: project.title, url: "" };

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % screenshots.length);

  return (
    <>
      <div className="ice-card rounded-3xl overflow-hidden">
        {/* Image frame: object-contain shows the full screenshot without cropping */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] bg-ice-surface-muted flex items-center justify-center p-2 sm:p-3">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="w-full h-full flex items-center justify-center cursor-zoom-in"
            aria-label={`Open full-screen preview of ${project.title} — ${current.title}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${project.id}-${activeIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full flex items-center justify-center"
              >
                <ScreenshotImage
                  src={current.url}
                  alt={`${project.title} — ${current.title}`}
                  title={project.title}
                  subtitle={current.title}
                  initials={project.initials}
                  gradient={project.gradient}
                  className="w-full h-full object-contain rounded-xl"
                />
              </motion.div>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/75 hover:bg-slate-900 text-white text-xs font-medium transition-colors cursor-pointer z-10"
            aria-label="Expand screenshot in lightbox"
          >
            <Maximize2 size={14} aria-hidden="true" />
            <span className="hidden sm:inline">Expand</span>
          </button>

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/65 text-white hover:bg-slate-900 transition-colors cursor-pointer z-10"
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/65 text-white hover:bg-slate-900 transition-colors cursor-pointer z-10"
                aria-label="Next screenshot"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Clean caption & indicators below the screenshot so nothing covers the image */}
        <div className="px-4 sm:px-5 py-3.5 border-t border-ice-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="shrink-0 px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider bg-ice-accent text-ice-accent-fg">
              {current.title}
            </span>
            <span className="text-xs text-ice-text-muted">
              {activeIndex + 1} / {screenshots.length}
            </span>
          </div>

          {screenshots.length > 1 && (
            <div className="flex items-center gap-1.5">
              {screenshots.map((shot, idx) => (
                <button
                  key={shot.url}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx
                      ? "w-6 bg-ice-accent"
                      : "w-2 bg-ice-border hover:bg-ice-accent/60"
                  }`}
                  aria-label={`View screenshot ${idx + 1}: ${shot.title}`}
                  aria-current={activeIndex === idx ? "true" : undefined}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} screenshot viewer: ${current.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", damping: 24, stiffness: 220 }}
              className="relative max-w-5xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/80 text-slate-200 hover:text-white hover:bg-slate-950 transition-colors cursor-pointer z-20"
                aria-label="Close lightbox"
              >
                <X size={20} aria-hidden="true" />
              </button>

              <div className="relative w-full min-h-[240px] max-h-[75vh] flex items-center justify-center bg-slate-950 overflow-hidden p-2">
                <ScreenshotImage
                  src={current.url}
                  alt={`${project.title} — ${current.title}`}
                  title={project.title}
                  subtitle={current.title}
                  initials={project.initials}
                  gradient={project.gradient}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />

                {screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/75 text-white hover:bg-slate-900 transition-colors cursor-pointer"
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft size={22} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/75 text-white hover:bg-slate-900 transition-colors cursor-pointer"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight size={22} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="bg-slate-900 px-6 py-4 text-sky-50 border-t border-sky-900/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-sky-300">
                    {project.title} — {activeIndex + 1} / {screenshots.length}
                  </span>
                  <h3 className="font-display font-bold text-lg">{current.title}</h3>
                </div>
                <p className="text-xs text-sky-200/75">
                  Use arrow keys to browse, Esc to close.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
