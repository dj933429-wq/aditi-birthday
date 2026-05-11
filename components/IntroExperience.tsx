"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CakeScene } from "./CakeScene";
import { TransitionReveal } from "./TransitionReveal";

export function IntroExperience() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExtinguished, setIsExtinguished] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isAudioInitialized, setIsAudioInitialized] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("storyflix-intro-seen");
    if (!hasSeenIntro) {
      setIsVisible(true);
      
      const hum = new Audio("/media/audio/intro-hum.mp3");
      hum.loop = true;
      hum.volume = 0.2;
      hum.play().catch(() => {});
      (window as any)._introHum = hum;
    }
  }, []);

  const extinguish = () => {
    if (isExtinguished) return;
    setIsExtinguished(true);
    
    if ((window as any)._introHum) {
      ((window as any)._introHum as HTMLAudioElement).pause();
    }
    
    const audio = new Audio("/media/audio/extinguish.mp3");
    audio.volume = 0.4;
    audio.play().catch(() => {});

    // Celebration Swell
    setTimeout(() => {
      setShowConfetti(true);
      const swell = new Audio("/media/audio/celebration-swell.mp3");
      swell.volume = 0.4;
      swell.play().catch(() => {});

      // Start transition after celebration
      setTimeout(() => {
        setIsTransitioning(true);
        const whoosh = new Audio("/media/audio/reveal-whoosh.mp3");
        whoosh.volume = 0.5;
        whoosh.play().catch(() => {});

        setTimeout(() => {
          setIsVisible(false);
          sessionStorage.setItem("storyflix-intro-seen", "true");
          if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
          }
        }, 1800);
      }, 1600);
    }, 800);
  };

  const startMicDetection = async () => {
    if (isAudioInitialized) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioContextClass = (window.AudioContext || (window as any).webkitAudioContext);
      const audioContext = new AudioContextClass();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);
      analyser.fftSize = 256;
      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      setIsAudioInitialized(true);
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      const checkVolume = () => {
        if (isExtinguished) return;
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) sum += dataArray[i];
        const average = sum / bufferLength;
        if (average > 65) extinguish();
        else animationFrameRef.current = requestAnimationFrame(checkVolume);
      };
      checkVolume();
    } catch (err) { console.warn(err); }
  };

  useEffect(() => {
    if (isVisible && !isExtinguished) void startMicDetection();
    return () => { if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current); };
  }, [isVisible, isExtinguished]);

  if (!isVisible) return null;

  return (
    <>
      <AnimatePresence>
        {isVisible && !isTransitioning && (
          <motion.div 
            className="intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="intro-ambient" />
            <div className="intro-bokeh" />
            
            {/* Background Particles */}
            <div style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }}>
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -120],
                    x: [0, (Math.random() - 0.5) * 40],
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 6 + Math.random() * 6,
                    repeat: Infinity,
                    delay: Math.random() * 6,
                  }}
                  style={{
                    position: "absolute",
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: "3px",
                    height: "3px",
                    background: i % 2 === 0 ? "#ffcc33" : "#fff",
                    borderRadius: "50%",
                    filter: "blur(1px)"
                  }}
                />
              ))}
            </div>

            <CakeScene isExtinguished={isExtinguished} />

            {/* Confetti Burst */}
            {showConfetti && (
              <div className="confetti-container">
                {[...Array(50)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="confetti-piece"
                    initial={{ 
                      x: i % 2 === 0 ? -50 : "calc(100vw + 50px)", 
                      y: "40vh",
                      rotate: 0,
                      opacity: 1
                    }}
                    animate={{ 
                      x: i % 2 === 0 ? "110vw" : "-10vw",
                      y: ["40vh", `${20 + Math.random() * 60}vh`],
                      rotate: 720,
                      opacity: [1, 1, 0]
                    }}
                    transition={{ 
                      duration: 2.5 + Math.random() * 1.5,
                      ease: [0.16, 1, 0.3, 1],
                      delay: Math.random() * 0.4
                    }}
                    style={{
                      width: 8 + Math.random() * 12,
                      height: 8 + Math.random() * 12,
                      background: ["#ff9a9e", "#fecfef", "#a57e44", "#ffd700"][i % 4],
                      borderRadius: i % 3 === 0 ? "50%" : "2px"
                    }}
                  />
                ))}
              </div>
            )}

            <div className="intro-instructions" style={{ opacity: isExtinguished ? 0 : undefined }}>
              {isAudioInitialized ? "Blow into your mic" : "Click and hold to blow"}
            </div>

            <div 
              style={{ position: "absolute", inset: 0, zIndex: 10, cursor: "pointer" }}
              onMouseDown={() => { if (!isExtinguished) { const t = setTimeout(extinguish, 800); (window as any)._blowTimer = t; } }}
              onMouseUp={() => clearTimeout((window as any)._blowTimer)}
              onTouchStart={() => { if (!isExtinguished) { const t = setTimeout(extinguish, 800); (window as any)._blowTimer = t; } }}
              onTouchEnd={() => clearTimeout((window as any)._blowTimer)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <TransitionReveal isTransitioning={isTransitioning} />
    </>
  );
}
