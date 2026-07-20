"use client";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[90] h-[3px] w-full origin-left"
    >
      <div className="h-full w-full" style={{ background: "linear-gradient(90deg,#7C3AED,#4F46E5,#06B6D4,#F59E0B)" }} />
    </motion.div>
  );
}
