"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { directorProfile } from "@/data/director";

const STORAGE_KEY = "studio-intro-v4";

export function StudioEntrance() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) {
        document.documentElement.removeAttribute("data-studio-intro");
        return;
      }
    } catch {
      document.documentElement.removeAttribute("data-studio-intro");
      return;
    }

    setVisible(true);
    document.body.style.overflow = "hidden";

    const t1 = setTimeout(() => {
      setExiting(true);
      document.documentElement.removeAttribute("data-studio-intro");
    }, 1150);

    const t2 = setTimeout(() => {
      finish();
    }, 1850);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  const finish = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    document.documentElement.removeAttribute("data-studio-intro");
    document.body.style.overflow = "";
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <motion.div
      initial={{ y: "0%" }}
      animate={exiting ? { y: "-100%" } : { y: "0%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-[#0B0B0B] px-6 text-[#FAF7F0]"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex flex-col items-center text-center"
      >
        <p className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em]">
          {directorProfile.fullName}
          <span className="text-[#FF2424]">.</span>
        </p>

        <div className="mt-6 h-[2px] w-40 overflow-hidden bg-white/15">
          <motion.div
            className="h-full bg-[#FF2424]"
            initial={{ scaleX: 0, transformOrigin: "left" }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
