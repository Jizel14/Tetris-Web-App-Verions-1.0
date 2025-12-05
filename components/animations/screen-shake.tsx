"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScreenShakeProps {
  children: ReactNode;
  intensity?: number;
  trigger?: boolean;
}

export function ScreenShake({ children, intensity = 1, trigger = false }: ScreenShakeProps) {
  if (!trigger) return <>{children}</>;

  return (
    <motion.div
      animate={{
        x: [0, -5 * intensity, 5 * intensity, -3 * intensity, 3 * intensity, 0],
        y: [0, -3 * intensity, 3 * intensity, -2 * intensity, 2 * intensity, 0],
      }}
      transition={{
        duration: 0.5,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

