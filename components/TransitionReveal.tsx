"use client";

import { motion } from "framer-motion";

type TransitionRevealProps = {
  isTransitioning: boolean;
};

export function TransitionReveal({ isTransitioning }: TransitionRevealProps) {
  return (
    <div className="transition-reveal-layer">
      {/* Left Wing */}
      <motion.div
        className="reveal-wing reveal-wing-left"
        initial={{ x: "-100%", opacity: 0 }}
        animate={isTransitioning ? { 
          x: "0%", 
          opacity: 1,
          transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
        } : {}}
      />
      
      {/* Right Wing */}
      <motion.div
        className="reveal-wing reveal-wing-right"
        initial={{ x: "100%", opacity: 0 }}
        animate={isTransitioning ? { 
          x: "0%", 
          opacity: 1,
          transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
        } : {}}
      />

      {/* Center Streaks / Particles can be added here */}
      {isTransitioning && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1.2 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 60%)",
            filter: "blur(40px)",
            zIndex: 1
          }}
        />
      )}
    </div>
  );
}
