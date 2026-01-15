import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Lock } from 'lucide-react';
import BadgeDetail from './BadgeDetail';

const BADGE_TIERS = {
  bronze: { bg: 'bg-gradient-to-br from-orange-900 to-orange-700', border: 'border-orange-600', glow: 'shadow-orange-600/50' },
  silver: { bg: 'bg-gradient-to-br from-gray-400 to-gray-500', border: 'border-gray-300', glow: 'shadow-gray-400/50' },
  gold: { bg: 'bg-gradient-to-br from-yellow-600 to-yellow-500', border: 'border-yellow-400', glow: 'shadow-yellow-500/50' },
  platinum: { bg: 'bg-gradient-to-br from-cyan-400 to-cyan-300', border: 'border-cyan-300', glow: 'shadow-cyan-400/50' },
  onyx: { bg: 'bg-gradient-to-br from-purple-600 to-purple-500', border: 'border-purple-400', glow: 'shadow-purple-500/50' },
};

export default function BadgeGrid({ badges = [], allBadges = [] }) {
  const earnedBadgeIds = new Set(badges);
  const [selectedBadge, setSelectedBadge] = useState(null);
  
  return (
    <div className="w-full">
      <h3 className="text-lg font-bold text-gray-200 mb-3 flex items-center gap-2">
        <Award className="w-5 h-5 text-purple-400" />
        Badge Collection ({badges.length}/{allBadges.length})
      </h3>
      
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
        {allBadges.length === 0 && badges.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-400">
            <Lock className="w-12 h-12 mx-auto mb-2 opacity-30" />
            <p className="text-sm">Scan QR codes to earn badges!</p>
          </div>
        ) : (
          allBadges.map((badge, idx) => {
            const isEarned = earnedBadgeIds.has(badge.badge_id);
            const tier = BADGE_TIERS[badge.rarity] || BADGE_TIERS.bronze;
            
            return (
              <motion.div
                key={badge.badge_id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03 }}
                className="relative cursor-pointer"
                onClick={() => isEarned && setSelectedBadge(badge)}
              >
                {/* Hexagon Badge */}
                <div className={`relative aspect-square ${isEarned ? 'opacity-100' : 'opacity-30'}`}>
                  {/* Outer hexagon glow */}
                  {isEarned && (
                    <div className={`absolute inset-0 ${tier.glow} blur-md opacity-50 animate-pulse`} 
                         style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)' }} />
                  )}
                  
                  {/* Hexagon container */}
                  <div 
                    className={`relative w-full h-full ${isEarned ? tier.bg : 'bg-gray-800'} border-2 ${isEarned ? tier.border : 'border-gray-700'} flex items-center justify-center shadow-lg`}
                    style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)' }}
                  >
                    {isEarned ? (
                      badge.icon && badge.icon.startsWith('http') ? (
                        <img src={badge.icon} alt={badge.name} className="w-full h-full object-cover" style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)' }} />
                      ) : (
                        <span className="text-2xl sm:text-3xl drop-shadow-lg">{badge.icon || '⬡'}</span>
                      )
                    ) : (
                      <Lock className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                    )}
                  </div>
                  
                  {/* Inner detail ring */}
                  {isEarned && (
                    <div 
                      className="absolute inset-[15%] border border-white/20"
                      style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)' }}
                    />
                  )}
                </div>
                
                {/* Badge name tooltip on hover */}
                {isEarned && (
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 hover:opacity-100 transition-opacity pointer-events-none z-10">
                    <div className="bg-gray-900 border border-amber-500 px-2 py-1 rounded text-xs text-gray-200 whitespace-nowrap shadow-lg">
                      {badge.name}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })
        )}
      </div>
      
      <BadgeDetail 
        badge={selectedBadge} 
        isOpen={!!selectedBadge} 
        onClose={() => setSelectedBadge(null)} 
      />
    </div>
  );
}