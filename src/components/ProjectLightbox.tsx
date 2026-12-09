"use client";

import React, { useState } from "react";
import { Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface ProjectLightboxProps {
  src: string;
  alt: string;
  caption?: string;
}

export function ProjectLightbox({ src, alt, caption }: ProjectLightboxProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="group relative overflow-hidden rounded-2xl border border-[#E2E4E9] bg-white p-2.5 shadow-sm sm:p-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative block w-full overflow-hidden rounded-xl bg-[#F6F6F3] text-left focus:outline-none"
          aria-label="Phóng to hình ảnh dự án"
        >
          <img
                  loading="eager"
                  decoding="async"
            src={src}
            alt={alt}
            className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#111317]/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors group-hover:bg-[#0057FF]">
            <Maximize2 className="h-3.5 w-3.5" />
            Xem phóng to
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-6xl overflow-hidden rounded-2xl bg-white p-2 shadow-2xl sm:p-3"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111317] text-white shadow-lg transition-colors hover:bg-[#0057FF]"
                aria-label="Đóng xem phóng to"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                  loading="lazy"
                  decoding="async"
                src={src}
                alt={alt}
                className="max-h-[80vh] w-auto rounded-xl object-contain"
              />
              {caption && (
                <p className="px-3 py-2.5 text-center text-xs font-medium text-[#555B66]">
                  {caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
