import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function XPBar({ currentXP, level }) {
  // XP required for next level (exponential growth)
  const xpForNextLevel = level * 200;
  const xpProgress = (currentXP % xpForNextLevel) / xpForNextLevel;
  const percentage = Math.min(xpProgress * 100, 100);
  
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <span className="text-sm font-semibold text-gray-200">XP Progress</span>
        </div>
        <span className="text-sm font-bold text-gray-300">
          {currentXP % xpForNextLevel} / {xpForNextLevel}
        </span>
      </div>
      
      <div className="h-6 bg-gray-800 rounded-full overflow-hidden shadow-inner relative">
        <motion.div
          className="h-full bg-amber-600 rounded-full relative"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="absolute inset-0 bg-amber-400/20 animate-pulse"></div>
        </motion.div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-white drop-shadow">
            {Math.round(percentage)}%
          </span>
        </div>
      </div>
    </div>
  );
}