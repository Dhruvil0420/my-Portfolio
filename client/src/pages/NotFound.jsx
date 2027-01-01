import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, FolderKanban } from "lucide-react";

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full min-h-[calc(100vh-16rem)] flex items-center justify-center px-4 py-20"
    >
      <div className="ice-card max-w-lg w-full text-center p-8 sm:p-12 rounded-3xl space-y-6">
        <p className="font-display font-black text-6xl sm:text-7xl text-ice-accent">
          404
        </p>
        <div className="space-y-2">
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-ice-text">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-ice-text-muted">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="btn-ice-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Go Home</span>
          </Link>
          <Link
            to="/projects"
            className="btn-ice-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
          >
            <FolderKanban size={16} aria-hidden="true" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
