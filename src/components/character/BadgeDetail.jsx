import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Award } from 'lucide-react';

const BADGE_TIERS = {
  bronze: { bg: 'bg-gradient-to-br from-orange-900 to-orange-700', border: 'border-orange-600', glow: 'shadow-orange-600/50', text: 'text-orange-400' },
  silver: { bg: 'bg-gradient-to-br from-gray-400 to-gray-500', border: 'border-gray-300', glow: 'shadow-gray-400/50', text: 'text-gray-300' },
  gold: { bg: 'bg-gradient-to-br from-yellow-600 to-yellow-500', border: 'border-yellow-400', glow: 'shadow-yellow-500/50', text: 'text-yellow-400' },
  platinum: { bg: 'bg-gradient-to-br from-cyan-400 to-cyan-300', border: 'border-cyan-300', glow: 'shadow-cyan-400/50', text: 'text-cyan-400' },
  onyx: { bg: 'bg-gradient-to-br from-purple-600 to-purple-500', border: 'border-purple-400', glow: 'shadow-purple-500/50', text: 'text-purple-400' },
};

export default function BadgeDetail({ badge, isOpen, onClose }) {
  if (!badge) return null;
  
  const tier = BADGE_TIERS[badge.rarity] || BADGE_TIERS.bronze;
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border border-amber-500 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className={`text-2xl font-bold ${tier.text} flex items-center gap-2`}>
            <Award className="w-6 h-6" />
            {badge.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Hexagon Badge Display */}
          <div className="flex justify-center">
            <div className="relative w-32 h-32">
              <div className={`absolute inset-0 ${tier.glow} blur-xl opacity-60 animate-pulse`} 
                   style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)' }} />
              
              <div 
                className={`relative w-full h-full ${tier.bg} border-4 ${tier.border} flex items-center justify-center shadow-2xl overflow-hidden`}
                style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)' }}
              >
                {badge.icon && badge.icon.startsWith('http') ? (
                  <img src={badge.icon} alt={badge.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-6xl drop-shadow-2xl">{badge.icon || '⬡'}</span>
                )}
              </div>
              
              <div 
                className="absolute inset-[15%] border-2 border-white/30"
                style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)' }}
              />
            </div>
          </div>
          
          {/* Badge Info */}
          <div className="space-y-3 text-center">
            <div className="bg-gray-800 border border-amber-500 rounded-lg p-3">
              <p className="text-sm text-gray-400 mb-1">Achievement</p>
              <p className="text-gray-200">{badge.description}</p>
            </div>
            
            {badge.achievement_text && (
              <div className="bg-gray-800 border border-amber-500 rounded-lg p-3">
                <p className="text-sm text-amber-400 italic">"{badge.achievement_text}"</p>
              </div>
            )}
            
            <div className="flex justify-center gap-4 text-sm">
              <div className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2">
                <span className="text-gray-400">Tier: </span>
                <span className={`font-bold ${tier.text} uppercase`}>{badge.rarity}</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}