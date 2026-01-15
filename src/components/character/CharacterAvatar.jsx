import React from 'react';
import { Shield, Sparkles, Star, Zap } from 'lucide-react';

const CHARACTER_COLORS = [
  'bg-gray-800',
  'bg-gray-700',
  'bg-slate-800',
  'bg-zinc-800',
  'bg-neutral-800',
  'bg-stone-800',
];

const COSMETIC_ACCESSORIES = {
  visor: '🕶️',
  jetpack: '🚀',
  shield: '🛡️',
  energy: '⚡',
  crystal: '💎',
  hoverboard: '🛹',
  laser: '🔫',
  antenna: '📡',
};

export default function CharacterAvatar({ seed, level, cosmetics = [], size = 'large' }) {
  const seedHash = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const colorIndex = seedHash % CHARACTER_COLORS.length;
  const bgColor = CHARACTER_COLORS[colorIndex];
  
  const dimensions = size === 'large' ? 'w-48 h-48' : size === 'medium' ? 'w-32 h-32' : 'w-16 h-16';
  const textSize = size === 'large' ? 'text-6xl' : size === 'medium' ? 'text-4xl' : 'text-2xl';
  
  // Generate character emoji based on seed (non-human)
  const characterEmojis = ['🤖', '👾', '👽', '🛸', '🦾', '🔮', '⚡', '🌟'];
  const characterIndex = seedHash % characterEmojis.length;
  const emoji = characterEmojis[characterIndex];
  
  return (
    <div className="relative flex items-center justify-center">
      <div className={`${dimensions} rounded-full flex items-center justify-center shadow-2xl border-2 border-amber-500 relative overflow-hidden`}>
        <img
          src="/tessl-creature.jpeg"
          alt="Character Avatar"
          className="w-full h-full object-cover"
        />
        
        {/* Level badge */}
        <div className="absolute -top-2 -right-2 bg-amber-600 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center border-2 border-gray-900 shadow-lg">
          <span className="text-sm">{level}</span>
        </div>
        
        {/* Cosmetic accessories */}
        {cosmetics.slice(0, 3).map((cosmetic, idx) => (
          <div 
            key={cosmetic}
            className="absolute text-2xl animate-bounce"
            style={{
              top: idx === 0 ? '-10px' : idx === 1 ? '50%' : 'auto',
              left: idx === 1 ? '-10px' : 'auto',
              right: idx === 0 ? '-10px' : idx === 2 ? '-10px' : 'auto',
              bottom: idx === 2 ? '-10px' : 'auto',
              animationDelay: `${idx * 0.2}s`,
            }}
          >
            {COSMETIC_ACCESSORIES[cosmetic] || '✨'}
          </div>
        ))}
      </div>
      
      {/* Glow effect */}
      <div className={`absolute ${dimensions} rounded-full bg-amber-600 opacity-20 blur-xl -z-10 animate-pulse`}></div>
    </div>
  );
}