"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { prepareAmbientAudio, resumeAmbientAudioIfWanted, startAmbientAudio } from "@/lib/ambientAudio";
import Image from "next/image";
import monogramImage from "@/app/Elegant Maroon Hindi-English Monogram with Lotus Accents.png";
import coupleCaricature from "@/app/Gemini_Generated_Image_g9hfymg9hfymg9hf.png";

interface EnvelopePreloaderProps {
  onComplete: () => void;
}

const PETALS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * 360;
  const radius = 100 + Math.random() * 200;
  const tx = Math.cos((angle * Math.PI) / 180) * radius;
  const ty = -Math.abs(Math.sin((angle * Math.PI) / 180)) * radius - 60;
  const rot = Math.random() * 360;
  const size = 6 + Math.random() * 8;
  const delay = 0.2 + Math.random() * 0.6;
  const color = ["#C5A55A", "#E5D3AA", "#7A1F2B", "#3F1018"][i % 4];
  return { tx, ty, rot, size, delay, color };
});

export default function EnvelopePreloader({ onComplete }: EnvelopePreloaderProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isDismissing, setIsDismissing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    void prepareAmbientAudio();
  }, []);

  const handleSealTap = useCallback(() => {
    if (isOpened) return;
    startAmbientAudio();
    setIsOpened(true);
  }, [isOpened]);

  const handleSkip = useCallback(() => {
    if (!isOpened) return;
    resumeAmbientAudioIfWanted();
    setIsDismissing(true);
    setTimeout(onComplete, 600);
  }, [isOpened, onComplete]);

  // Close the envelope on outside click
  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (!containerRef.current || containerRef.current.contains(e.target as Node)) return;
      if (isOpened) setIsDismissing(true);
    };

    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, [isOpened]);

  useEffect(() => {
    if (!isOpened) return;

    const handleWheel = (event: WheelEvent) => {
      if (event.deltaY > 20) handleSkip();
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (touchStartY.current === null) return;
      const endY = event.changedTouches[0]?.clientY ?? touchStartY.current;
      if (touchStartY.current - endY > 35) handleSkip();
      touchStartY.current = null;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isOpened, handleSkip]);

  return (
    <AnimatePresence>
      {!isDismissing && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background:
              "radial-gradient(circle at 50% 42%, rgba(122,31,43,0.10), transparent 22%), radial-gradient(circle at 50% 100%, rgba(197,165,90,0.10), transparent 30%), repeating-linear-gradient(32deg, rgba(98,86,62,0.022) 0 1px, transparent 1px 5px), repeating-linear-gradient(122deg, rgba(255,255,255,0.46) 0 1px, transparent 1px 7px), #FFFDF7",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "min(340px, calc(100vw - 40px))",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: "translateY(-8px)",
            }}
          >
            <AnimatePresence>
              {!isOpened && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.45 }}
                  style={{
                    height: 22,
                    marginBottom: 22,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: 11,
                    color: "#7A1F2B",
                    letterSpacing: 4,
                    lineHeight: 1,
                    textAlign: "center",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  You are invited
                </motion.div>
              )}
            </AnimatePresence>

            <div style={{ position: "relative", width: 280, height: 200, perspective: 1000 }}>
              {/* Envelope body */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(145deg, #FFFDF7 0%, #F7F1E4 55%, #EEE3CA 100%)",
                  border: "none",
                  borderRadius: 4,
                  boxShadow: "0 20px 70px rgba(20, 31, 56, 0.16), inset 0 0 0 8px rgba(197,165,90,0.06)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 8,
                    borderRadius: 8,
                    border: "none",
                  }}
                />
              </div>

              {/* Flap */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 100,
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                  transform: isOpened ? "rotateX(-180deg)" : "rotateX(0deg)",
                  transition: "transform 1.6s cubic-bezier(0.4, 0, 0.15, 1)",
                  zIndex: isOpened ? 0 : 3,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, #872638 0%, #5F1724 100%)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      boxShadow: "inset 0 0 0 1.5px rgba(197,165,90,0.3)",
                    }}
                  />
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, #FFFDF7 0%, #F2E4C1 100%)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    transform: "rotateX(180deg)",
                    backfaceVisibility: "hidden",
                }}
                />
              </div>

              {/* Wax Seal — the main CTA */}
              <motion.button
                onClick={handleSealTap}
                animate={
                  isOpened
                    ? { opacity: 0, scale: 0.3, rotate: 45 }
                    : { scale: [1, 1.06, 1] }
                }
                transition={
                  isOpened
                    ? { duration: 0.6 }
                    : { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }
                style={{
                  position: "absolute",
                  top: 50,
                  left: "50%",
                  marginLeft: -32,
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 32% 28%, #F2DCAD 0%, #D9BF80 32%, var(--gold) 58%, #957439 100%)",
                  boxShadow: "0 8px 22px rgba(23, 35, 63, 0.28), inset 0 0 0 2px rgba(255, 248, 220, 0.42), inset 0 0 0 5px rgba(145, 112, 57, 0.22), 0 0 28px rgba(197, 165, 90, 0.26)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 5,
                  color: "var(--navy)",
                  border: "none",
                  cursor: "pointer",
                  outline: "none",
                }}
                aria-label="Tap to open the invitation"
              >
                <Image
                  src={monogramImage}
                  alt="Elegant Maroon Hindi-English Monogram with Lotus Accents"
                  fill
                  sizes="64px"
                  priority
                  style={{ objectFit: "cover", borderRadius: "50%" }}
                />
              </motion.button>

              {/* Petal particles — on open */}
              {PETALS.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0 }}
                  animate={
                    isOpened
                      ? {
                          opacity: [0, 0.9, 0],
                          x: p.tx,
                          y: p.ty,
                          rotate: p.rot,
                          scale: [0, 1.2, 0.4],
                        }
                      : {}
                  }
                  transition={{ duration: 2.2, delay: p.delay, ease: "easeOut" }}
                  style={{
                    position: "absolute",
                    top: "40%",
                    left: "50%",
                    width: p.size,
                    height: p.size * 1.5,
                    borderRadius: "50% 50% 50% 0",
                    background: p.color,
                    pointerEvents: "none",
                    zIndex: 6,
                  }}
                />
              ))}

              {/* Card rising from envelope */}
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={isOpened ? { opacity: 1, y: -136, scale: 1 } : { opacity: 0, y: 30, scale: 0.96 }}
                transition={{ duration: 1.2, delay: isOpened ? 0.7 : 0, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "absolute",
                  top: 16,
                  left: 4,
                  right: 4,
                  height: 238,
                  background: "linear-gradient(170deg, #FFFDF8 0%, #F8F1DF 72%, #F2E4C1 100%)",
                  borderRadius: 10,
                  border: "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  overflow: "hidden",
                  zIndex: 1,
                  boxShadow: "0 18px 44px rgba(23, 35, 63, 0.16)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 7,
                    border: "1px solid rgba(197, 165, 90, 0.28)",
                    borderRadius: 6,
                    pointerEvents: "none",
                  }}
                />

                <span
                  style={{
                    marginTop: 16,
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: 8,
                    color: "#26385F",
                    letterSpacing: 3,
                    textTransform: "uppercase",
                  }}
                >
                  Together with their families
                </span>

                <div
                  style={{
                    marginTop: 4,
                    fontFamily: "var(--font-pinyon), cursive",
                    fontSize: 34,
                    color: "#26385F",
                    lineHeight: 1,
                    textAlign: "center",
                  }}
                >
                  Madhu <span style={{ color: "var(--gold)", fontSize: 20 }}>&amp;</span> Surendra
                </div>

                <Image
                  src={coupleCaricature}
                  alt="Illustrated portrait of Madhu and Surendra"
                  width={1024}
                  height={1536}
                  priority
                  style={{
                    width: 180,
                    height: 112,
                    marginTop: 2,
                    flexShrink: 0,
                    objectFit: "cover",
                    objectPosition: "center 38%",
                    borderRadius: 8,
                  }}
                />

                <span
                  style={{
                    marginTop: 0,
                    fontFamily: "var(--font-lora), serif",
                    fontSize: 10,
                    color: "#A88A4A",
                    letterSpacing: 3,
                    textTransform: "uppercase",
                  }}
                >
                  29 December 2026
                </span>
              </motion.div>
            </div>

            {/* Bottom text */}
            <AnimatePresence>
              {!isOpened && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  style={{
                    marginTop: 36,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    style={{
                      fontFamily: "var(--font-great-vibes), cursive",
                      fontSize: 24,
                      color: "rgb(122, 31, 43)",
                      lineHeight: 1,
                      marginBottom: 0,
                    }}
                  >
                    To You and Your Family
                  </motion.span>

                  <motion.button
                    type="button"
                    onClick={handleSealTap}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    animate={{ boxShadow: ["0 8px 24px rgba(23,35,63,0.16)", "0 12px 32px rgba(197,165,90,0.28)", "0 8px 24px rgba(23,35,63,0.16)"] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      minWidth: 180,
                      height: 52,
                      borderRadius: 999,
                      border: "1px solid rgba(197, 165, 90, 0.85)",
                      background: "linear-gradient(135deg, #872638 0%, #5F1724 68%, #3F1018 100%)",
                      color: "#FFF9EA",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      padding: "0 24px",
                      cursor: "pointer",
                      fontFamily: "var(--font-poppins), sans-serif",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: 2.5,
                      textTransform: "uppercase",
                    }}
                    aria-label="Tap to open the reception invitation"
                  >
                    <span>Tap to open</span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      →
                    </motion.span>
                  </motion.button>

                  <span
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 12,
                      color: "var(--navy)",
                      letterSpacing: 2,
                      textTransform: "uppercase",
                      opacity: 0.55,
                    }}
                  >
                    or Tap the seal to unveil the invitation
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* After open — scroll to enter */}
            <AnimatePresence>
              {isOpened && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: 2 }}
                  onClick={handleSkip}
                  style={{
                    marginTop: 56,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    outline: "none",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 14,
                      color: "var(--brown)",
                      letterSpacing: 3,
                      textTransform: "uppercase",
                      opacity: 0.6,
                    }}
                  >
                    Enter the celebration
                  </span>
                  <motion.span
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{ fontSize: 18, color: "var(--gold)" }}
                  >
                    ↓
                  </motion.span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Fine ornamental frame inspired by a formal printed invitation */}
            {Array.from({ length: 18 }).map((_, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                animate={{
                  y: [0, -18, 8, 0],
                  x: [0, i % 2 ? 8 : -8, 0],
                  rotate: [0, 180, 360],
                  opacity: [0.15, 0.75, 0.15],
                }}
                transition={{ duration: 5 + (i % 5), repeat: Infinity, delay: i * 0.16 }}
                style={{
                  position: "absolute",
                  left: `${7 + ((i * 37) % 86)}%`,
                  top: `${8 + ((i * 23) % 78)}%`,
                  width: i % 3 === 0 ? 7 : 3,
                  height: i % 3 === 0 ? 7 : 3,
                  borderRadius: i % 3 === 0 ? "50%" : "1px",
                  background: i % 4 === 0 ? "var(--navy)" : "var(--gold)",
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
