"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Star, Coins, Sparkles, Check } from "lucide-react";
import { Level } from "@/lib/game/levels";

interface LevelCompleteScreenProps {
  level: Level;
  score: number;
  lines: number;
  time: number;
  onNext: () => void;
  onRetry: () => void;
  onMenu: () => void;
}

export function LevelCompleteScreen({
  level,
  score,
  lines,
  time,
  onNext,
  onRetry,
  onMenu,
}: LevelCompleteScreenProps) {
  const stars = calculateStars(level, score, time);
  const isPerfect = stars === 3;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[100] p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          className="bg-slate-900 border-2 border-green-500/50 rounded-lg p-8 max-w-md w-full relative overflow-hidden"
        >
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-blue-500/10" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-6"
            >
              <div className="relative">
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center">
                  <Check className="w-12 h-12 text-white" />
                </div>
                {isPerfect && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -top-2 -right-2"
                  >
                    <Sparkles className="w-8 h-8 text-yellow-400" />
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold text-center text-white mb-2"
            >
              Level Complete!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center text-slate-400 mb-6"
            >
              {level.name}
            </motion.p>

            {/* Stars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center gap-2 mb-6"
            >
              {[1, 2, 3].map((star) => (
                <motion.div
                  key={star}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{
                    scale: star <= stars ? 1 : 0.5,
                    rotate: 0,
                  }}
                  transition={{
                    delay: 0.6 + star * 0.1,
                    type: "spring",
                    stiffness: 200,
                  }}
                >
                  <Star
                    className={`w-10 h-10 ${
                      star <= stars
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-slate-600"
                    }`}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="space-y-3 mb-6"
            >
              <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <span className="text-slate-400">Score</span>
                <span className="text-white font-bold">{score.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <span className="text-slate-400">Lines Cleared</span>
                <span className="text-white font-bold">{lines}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <span className="text-slate-400">Time</span>
                <span className="text-white font-bold">
                  {(time / 1000).toFixed(1)}s
                </span>
              </div>
            </motion.div>

            {/* Rewards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/50 rounded-lg p-4 mb-6"
            >
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <span className="font-bold text-white">Rewards</span>
              </div>
              <div className="flex items-center gap-4">
                {level.rewards.coins && (
                  <div className="flex items-center gap-2">
                    <Coins className="w-5 h-5 text-yellow-400" />
                    <span className="text-white font-semibold">
                      +{level.rewards.coins} coins
                    </span>
                  </div>
                )}
                {level.rewards.xp && (
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-blue-400" />
                    <span className="text-white font-semibold">
                      +{level.rewards.xp} XP
                    </span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex gap-3"
            >
              <button
                onClick={onRetry}
                className="flex-1 px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-semibold transition-colors"
              >
                Retry
              </button>
              <button
                onClick={onMenu}
                className="flex-1 px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-semibold transition-colors"
              >
                Menu
              </button>
              <button
                onClick={onNext}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg text-white font-semibold transition-colors"
              >
                Next Level
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function calculateStars(level: Level, score: number, time: number): number {
  // Simple star calculation based on performance
  // 3 stars: Excellent performance
  // 2 stars: Good performance
  // 1 star: Completed the level
  const timeBonus = level.timeLimit
    ? time < level.timeLimit * 1000 * 0.5
      ? 1
      : 0
    : 0;
  const scoreBonus = score > level.targetLines * 1000 ? 1 : 0;
  return Math.min(1 + timeBonus + scoreBonus, 3);
}

