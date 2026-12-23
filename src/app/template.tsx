"use client";

import { motion } from "motion/react";
import { useEffect } from "react";
import { markPageReady } from "@/lib/pageReady";

export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(markPageReady, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
