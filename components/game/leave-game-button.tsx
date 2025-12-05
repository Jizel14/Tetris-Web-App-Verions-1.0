"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

interface LeaveGameButtonProps {
  onLeave: () => void;
  variant?: "icon" | "button";
  className?: string;
}

export function LeaveGameButton({ onLeave, variant = "icon", className = "" }: LeaveGameButtonProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  // Close on escape key
  useEffect(() => {
    if (showConfirm) {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setShowConfirm(false);
        }
      };
      window.addEventListener("keydown", handleEscape);
      return () => window.removeEventListener("keydown", handleEscape);
    }
  }, [showConfirm]);

  const handleConfirm = () => {
    setShowConfirm(false);
    onLeave();
  };

  if (variant === "icon") {
    return (
      <>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowConfirm(true)}
          className={`relative p-2 hover:bg-red-500/20 rounded-lg transition-colors ${className}`}
          title="Leave Game"
        >
          <X className="w-5 h-5 text-red-400" />
        </motion.button>

        <AnimatePresence>
          {showConfirm && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowConfirm(false)}
                className="fixed inset-0 bg-black/80 z-[9998]"
              />
              
              {/* Confirmation Dialog */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-900 border-2 border-red-500/50 rounded-lg p-6 z-[9999] min-w-[300px]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-red-500/20 rounded-lg">
                    <LogOut className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Leave Game?</h3>
                </div>
                <p className="text-slate-400 mb-6">
                  Are you sure you want to leave? Your progress will be lost.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleConfirm}
                    className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold transition-colors"
                  >
                    Yes, Leave
                  </button>
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowConfirm(true)}
        className={`flex items-center gap-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 border border-red-500/50 rounded-lg text-red-400 transition-colors ${className}`}
      >
        <LogOut className="w-4 h-4" />
        <span>Leave Game</span>
      </motion.button>

      <AnimatePresence>
        {showConfirm && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirm(false)}
              className="fixed inset-0 bg-black/80 z-[9998]"
            />
            
            {/* Confirmation Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-900 border-2 border-red-500/50 rounded-lg p-6 z-[9999] min-w-[300px]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-500/20 rounded-lg">
                  <LogOut className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Leave Game?</h3>
              </div>
              <p className="text-slate-400 mb-6">
                Are you sure you want to leave? Your progress will be lost.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleConfirm}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold transition-colors"
                >
                  Yes, Leave
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

