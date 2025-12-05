"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Zap, Flame, Star, Target } from "lucide-react";

interface BattleEffectsProps {
  trigger: "lineClear" | "combo" | "levelUp" | "powerUp";
  intensity?: number;
  onComplete?: () => void;
}

export function BattleEffects({ trigger, intensity = 1, onComplete }: BattleEffectsProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // Generate particles based on trigger
    const newParticles = Array.from({ length: 20 * intensity }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 0.5,
    }));
    setParticles(newParticles);

    const timer = setTimeout(() => {
      onComplete?.();
    }, 2000);

    return () => clearTimeout(timer);
  }, [trigger, intensity, onComplete]);

  const getColor = () => {
    switch (trigger) {
      case "lineClear":
        return "text-blue-400";
      case "combo":
        return "text-yellow-400";
      case "levelUp":
        return "text-purple-400";
      case "powerUp":
        return "text-green-400";
      default:
        return "text-blue-400";
    }
  };

  const getIcon = () => {
    switch (trigger) {
      case "lineClear":
        return Zap;
      case "combo":
        return Star;
      case "levelUp":
        return Target;
      case "powerUp":
        return Flame;
      default:
        return Zap;
    }
  };

  const Icon = getIcon();

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 0, scale: 0, x: "50%", y: "50%" }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
              x: `${particle.x}%`,
              y: `${particle.y}%`,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              delay: particle.delay,
              ease: "easeOut",
            }}
            className="absolute"
          >
            <Icon className={`w-4 h-4 ${getColor()}`} />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Screen flash effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 0.3 }}
        className={`absolute inset-0 ${
          trigger === "lineClear" ? "bg-blue-500" :
          trigger === "combo" ? "bg-yellow-500" :
          trigger === "levelUp" ? "bg-purple-500" :
          "bg-green-500"
        }`}
      />
    </div>
  );
}

