"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";

type CakeSceneProps = {
  isExtinguished: boolean;
};

export function CakeScene({ isExtinguished }: CakeSceneProps) {
  const flameControls = useAnimation();

  useEffect(() => {
    if (isExtinguished) {
      flameControls.start({
        scale: 0,
        opacity: 0,
        transition: { duration: 0.2, ease: "easeOut" }
      });
    } else {
      flameControls.start({
        scale: [1, 1.08, 0.96, 1],
        rotate: [0, 1.5, -1.5, 0],
        transition: {
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut"
        }
      });
    }
  }, [isExtinguished, flameControls]);

  return (
    <div className="cake-container">
      {/* Candles Group */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "-10px", zIndex: 3 }}>
        {[...Array(3)].map((_, i) => (
          <div key={i} style={{ position: "relative", transform: `translateY(${i === 1 ? -10 : 0}px)` }}>
            <motion.div 
              className="candle-flame"
              animate={flameControls}
              style={{ margin: "0 auto" }}
            />
            <motion.div 
              className="flame-glow"
              animate={{
                opacity: isExtinguished ? 0 : [0.18, 0.25, 0.18],
                scale: isExtinguished ? 0 : [1, 1.15, 1]
              }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            />
            
            {/* Wick */}
            <div style={{ width: "2px", height: "8px", background: "#333", margin: "2px auto 0" }} />
            
            {/* Candle Body */}
            <div style={{
              width: "14px",
              height: "50px",
              background: i === 1 ? "linear-gradient(to right, #ff9a9e, #fecfef)" : "linear-gradient(to right, #a1c4fd, #c2e9fb)",
              borderRadius: "4px",
              boxShadow: "inset -2px 0 5px rgba(0,0,0,0.1)"
            }} />
          </div>
        ))}
      </div>

      {/* Top Layer */}
      <div style={{
        width: "220px",
        height: "80px",
        background: "linear-gradient(180deg, #fff 0%, #fdf5f5 100%)",
        borderRadius: "12px 12px 0 0",
        position: "relative",
        zIndex: 2,
        boxShadow: "inset 0 2px 4px rgba(255,255,255,1), 0 4px 15px rgba(0,0,0,0.1)"
      }}>
        {/* Frosting Drips */}
        <div style={{
          position: "absolute",
          top: "0",
          left: "0",
          right: "0",
          height: "25px",
          background: "linear-gradient(180deg, #ffb7b7 0%, #ff9a9e 100%)",
          borderRadius: "12px 12px 10px 10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
        }} />
      </div>

      {/* Middle Layer */}
      <div style={{
        width: "300px",
        height: "90px",
        background: "linear-gradient(180deg, #fdf5f5 0%, #f9eaea 100%)",
        position: "relative",
        zIndex: 1,
        marginTop: "-1px",
        boxShadow: "inset 0 2px 4px rgba(255,255,255,0.8), 0 10px 20px rgba(0,0,0,0.1)"
      }}>
        {/* Gold Trim */}
        <div style={{
          position: "absolute",
          bottom: "10px",
          left: "0",
          right: "0",
          height: "4px",
          background: "linear-gradient(90deg, transparent, rgba(165, 126, 68, 0.4), transparent)"
        }} />
      </div>

      {/* Bottom Layer */}
      <div style={{
        width: "380px",
        height: "100px",
        background: "linear-gradient(180deg, #f9eaea 0%, #f5e0e0 100%)",
        borderRadius: "0 0 16px 16px",
        position: "relative",
        zIndex: 0,
        marginTop: "-1px",
        boxShadow: "0 20px 50px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.5)"
      }} />

      {/* Plate */}
      <div style={{
        width: "460px",
        height: "24px",
        background: "rgba(255,255,255,0.08)",
        borderRadius: "50%",
        marginTop: "-12px",
        filter: "blur(2px)",
        boxShadow: "0 15px 40px rgba(0,0,0,0.5)"
      }} />

      {/* Smoke Particles */}
      {isExtinguished && (
        <div style={{ position: "absolute", top: "-40px" }}>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="smoke-particle"
              initial={{ x: (i - 3.5) * 10, y: 0, opacity: 0.8, scale: 0.5 }}
              animate={{
                x: (i - 3.5) * 20 + (Math.random() - 0.5) * 40,
                y: -100 - Math.random() * 60,
                opacity: 0,
                scale: 2.5
              }}
              transition={{
                duration: 2.5 + Math.random(),
                delay: i * 0.05,
                ease: "easeOut"
              }}
              style={{
                width: 12 + Math.random() * 12,
                height: 12 + Math.random() * 12,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
