"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface ComboEffectProps {
  combo: number;
  onComplete?: () => void;
}

export function ComboEffect({ combo, onComplete }: ComboEffectProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (combo > 1) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        onComplete?.();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [combo, onComplete]);

  if (combo <= 1) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: -100 }}
          className="fixed bottom-32 left-1/2 transform -translate-x-1/2 z-40 pointer-events-none"
        >
          <div className="relative">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="text-6xl font-bold text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]"
            >
              {combo}x COMBO!
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 2, 2] }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 bg-yellow-400/30 rounded-full blur-xl"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

