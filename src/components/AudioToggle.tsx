"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { subscribeAmbientAudio, toggleAmbientAudio } from "@/lib/ambientAudio";

export function useAudioToggle() {
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeAmbientAudio((isPlaying) => {
      setIsMuted(!isPlaying);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  const toggle = useCallback(() => {
    toggleAmbientAudio();
  }, []);

  return { isMuted, toggle } as const;
}

function SpeakerOffIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#C5A55A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function SpeakerOnIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#C5A55A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <motion.path
        d="M15.54 8.46a5 5 0 0 1 0 7.07"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      />
      <motion.path
        d="M19.07 4.93a10 10 0 0 1 0 14.14"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.15 }}
      />
    </svg>
  );
}

export default function AudioToggle() {
  const { isMuted, toggle } = useAudioToggle();

  return (
    <motion.button
      onClick={toggle}
      aria-label={isMuted ? "Unmute background music" : "Mute background music"}
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A55A]/40 bg-[#FFFDF7]/90 text-[#7A1F2B] backdrop-blur-md shadow-lg cursor-pointer"
      whileTap={{ scale: 0.9 }}
      animate={
        !isMuted
          ? {
              boxShadow: [
                "0 0 0 0 rgba(197,165,90,0.3)",
                "0 0 0 10px rgba(197,165,90,0)",
              ],
            }
          : {}
      }
      transition={
        !isMuted
          ? { duration: 1.5, repeat: Infinity, ease: "easeOut" }
          : {}
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {isMuted ? (
          <motion.span
            key="off"
            initial={{ scale: 0.5, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.5, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center justify-center"
          >
            <SpeakerOffIcon />
          </motion.span>
        ) : (
          <motion.span
            key="on"
            initial={{ scale: 0.5, rotate: 90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.5, rotate: -90, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center justify-center"
          >
            <SpeakerOnIcon />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
