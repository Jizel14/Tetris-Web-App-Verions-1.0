"use client";

import { motion } from "framer-motion";
import { Lock, Check, Star, Clock, Target } from "lucide-react";
import { LEVELS, Level, getUnlockedLevels } from "@/lib/game/levels";

interface LevelSelectorProps {
  completedLevelIds: number[];
  onSelectLevel: (level: Level) => void;
  onClose: () => void;
}

export function LevelSelector({ completedLevelIds, onSelectLevel, onClose }: LevelSelectorProps) {
  const unlockedLevels = getUnlockedLevels(completedLevelIds);

  const getLevelStatus = (level: Level) => {
    if (completedLevelIds.includes(level.id)) {
      return "completed";
    }
    if (unlockedLevels.some((l) => l.id === level.id)) {
      return "unlocked";
    }
    return "locked";
  };

  const getStarsForLevel = (level: Level) => {
    // Simple star calculation based on performance
    // In a real implementation, this would be based on actual performance metrics
    return completedLevelIds.includes(level.id) ? 3 : 0;
  };

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[100] p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-900 border-2 border-blue-500/50 rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white neon-text text-blue-400">
            Select Level
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <span className="text-white text-xl">×</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LEVELS.map((level, index) => {
            const status = getLevelStatus(level);
            const stars = getStarsForLevel(level);
            const isCompleted = status === "completed";
            const isUnlocked = status === "unlocked";

            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  if (isUnlocked || isCompleted) {
                    onSelectLevel(level);
                  }
                }}
                className={`
                  relative p-4 rounded-lg border-2 transition-all cursor-pointer
                  ${
                    isCompleted
                      ? "bg-green-500/10 border-green-500/50 hover:border-green-500"
                      : isUnlocked
                      ? "bg-blue-500/10 border-blue-500/50 hover:border-blue-500 hover:scale-105"
                      : "bg-slate-800/50 border-slate-700 opacity-50 cursor-not-allowed"
                  }
                `}
              >
                {/* Level Number Badge */}
                <div className="absolute top-2 right-2">
                  <div
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center font-bold
                      ${
                        isCompleted
                          ? "bg-green-500 text-white"
                          : isUnlocked
                          ? "bg-blue-500 text-white"
                          : "bg-slate-700 text-slate-400"
                      }
                    `}
                  >
                    {isUnlocked || isCompleted ? (
                      level.id
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                  </div>
                </div>

                {/* Stars */}
                {isCompleted && (
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= stars
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-600"
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Level Name */}
                <h3 className="text-xl font-bold text-white mb-2">{level.name}</h3>

                {/* Level Description */}
                <p className="text-sm text-slate-400 mb-3">{level.description}</p>

                {/* Level Goals */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Target className="w-4 h-4 text-blue-400" />
                    <span className="text-slate-300">
                      Clear {level.targetLines} lines
                    </span>
                  </div>
                  {level.timeLimit && (
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-yellow-400" />
                      <span className="text-slate-300">
                        {level.timeLimit}s time limit
                      </span>
                    </div>
                  )}
                </div>

                {/* Rewards Preview */}
                <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-700">
                  {level.rewards.coins && (
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">💰</span>
                      <span>{level.rewards.coins}</span>
                    </div>
                  )}
                  {level.rewards.xp && (
                    <div className="flex items-center gap-1">
                      <span className="text-blue-400">⭐</span>
                      <span>{level.rewards.xp} XP</span>
                    </div>
                  )}
                </div>

                {/* Completed Checkmark */}
                {isCompleted && (
                  <div className="absolute bottom-2 right-2">
                    <div className="bg-green-500 rounded-full p-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Progress Summary */}
        <div className="mt-6 pt-6 border-t border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Progress</p>
              <p className="text-white font-bold text-lg">
                {completedLevelIds.length} / {LEVELS.length} levels completed
              </p>
            </div>
            <div className="w-48 bg-slate-800 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${(completedLevelIds.length / LEVELS.length) * 100}%`,
                }}
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
