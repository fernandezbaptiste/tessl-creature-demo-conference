import React, { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Share2, Download } from 'lucide-react';
import CharacterAvatar from './CharacterAvatar';
import html2canvas from 'html2canvas';

export default function ShareCard({ character, badges = [] }) {
  const cardRef = useRef(null);

  const handleShare = async () => {
    if (!cardRef.current) return;

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
      });

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `${character.name}-level-${character.level}.png`;
          link.click();
          URL.revokeObjectURL(url);
        }
      });
    } catch (error) {
      console.error('Error generating card:', error);
    }
  };

  return (
    <div className="space-y-4">
      <div ref={cardRef} className="bg-gray-950 p-8 rounded-xl">
        <Card className="shadow-2xl border-2 border-amber-500 overflow-hidden bg-gray-900">
          <div className="bg-gray-900 p-6 text-center border-b border-amber-500">
            <h2 className="text-3xl font-bold text-amber-400 mb-2">{character.name}</h2>
            <p className="text-gray-400 text-sm">Conference Champion</p>
          </div>
          
          <CardContent className="p-8 text-center space-y-6 bg-gray-900">
            <CharacterAvatar 
              seed={character.seed} 
              level={character.level} 
              cosmetics={character.cosmetics}
              size="large"
            />
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800 rounded-lg p-4 border border-amber-500">
                <p className="text-sm text-gray-400 font-medium">Level</p>
                <p className="text-3xl font-bold text-amber-400">{character.level}</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 border border-amber-500">
                <p className="text-sm text-gray-400 font-medium">Total XP</p>
                <p className="text-3xl font-bold text-amber-400">{character.xp}</p>
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-amber-500">
              <p className="text-sm text-gray-400 font-medium mb-2">Badges Earned</p>
              <div className="flex justify-center gap-2 flex-wrap">
                {badges.slice(0, 6).map((badge) => (
                  <span key={badge.badge_id} className="text-2xl">{badge.icon || '🏆'}</span>
                ))}
                {badges.length > 6 && (
                  <span className="text-sm text-gray-400">+{badges.length - 6} more</span>
                )}
                {badges.length === 0 && (
                  <span className="text-sm text-gray-500">No badges yet</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Button 
        onClick={handleShare} 
        className="w-full bg-amber-600 hover:bg-amber-700 text-white"
        size="lg"
      >
        <Download className="w-5 h-5 mr-2" />
        Download Character Card
      </Button>
    </div>
  );
}