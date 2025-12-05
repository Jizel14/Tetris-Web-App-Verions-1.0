"use client";

import { motion } from "framer-motion";
import { Target, Clock, Trophy } from "lucide-react";
import { Level } from "@/lib/game/levels";

interface LevelProgressProps {
  level: Level;
  currentLines: number;
  currentTime: number; // in milliseconds
  isTimeLimit: boolean;
}

export function LevelProgress({
  level,
  currentLines,
  currentTime,
  isTimeLimit,
}: LevelProgressProps) {
  const linesProgress = Math.min((currentLines / level.targetLines) * 100, 100);
  const timeRemaining = level.timeLimit
    ? Math.max(level.timeLimit * 1000 - currentTime, 0)
    : null;
  const timeProgress = level.timeLimit
    ? Math.max((timeRemaining! / (level.timeLimit * 1000)) * 100, 0)
    : null;

  return (
    <div className="bg-slate-900/80 border-2 border-blue-500/50 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-5 h-5 text-yellow-400" />
        <h3 className="text-lg font-bold text-white">{level.name}</h3>
      </div>

      {/* Lines Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-slate-300">Lines</span>
          </div>
          <span className="text-sm font-bold text-white">
            {currentLines} / {level.targetLines}
          </span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${linesProgress}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
          />
        </div>
      </div>

      {/* Time Progress */}
      {isTimeLimit && timeRemaining !== null && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-slate-300">Time Remaining</span>
            </div>
            <span
              className={`text-sm font-bold ${
                timeRemaining < 10000 ? "text-red-400" : "text-white"
              }`}
            >
              {Math.ceil(timeRemaining / 1000)}s
            </span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 100 }}
              animate={{ width: `${timeProgress}%` }}
              transition={{ duration: 0.1 }}
              className={`h-full ${
                timeRemaining < 10000
                  ? "bg-gradient-to-r from-red-500 to-orange-500"
                  : "bg-gradient-to-r from-yellow-500 to-orange-500"
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}

