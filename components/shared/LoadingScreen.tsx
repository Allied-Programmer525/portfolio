"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 bg-background"
        >
          <div className="relative h-16 w-16">
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-t-cyan border-r-primary border-b-violet border-l-transparent"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            />
          </div>
          <p className="font-display text-sm tracking-[0.3em] text-muted">
            NS<span className="text-cyan">.</span>DEV
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
