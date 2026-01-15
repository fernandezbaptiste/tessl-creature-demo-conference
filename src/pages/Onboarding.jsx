import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Wand2 } from 'lucide-react';
import { motion } from 'framer-motion';
import CharacterAvatar from '../components/character/CharacterAvatar';

const STARTER_ITEMS = [
  { id: 'visor', name: 'Tech Visor', icon: '🕶️' },
  { id: 'jetpack', name: 'Jetpack', icon: '🚀' },
  { id: 'hoverboard', name: 'Hoverboard', icon: '🛹' },
  { id: 'shield', name: 'Energy Shield', icon: '🛡️' },
  { id: 'crystal', name: 'Power Crystal', icon: '💎' },
  { id: 'laser', name: 'Laser Blaster', icon: '🔫' },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [seed, setSeed] = useState(generateSeed());
  const [selectedItems, setSelectedItems] = useState([]);
  const [isCreating, setIsCreating] = useState(false);

  function generateSeed() {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }

  const handleReroll = () => {
    setSeed(generateSeed());
  };

  const toggleItem = (itemId) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId].slice(0, 2) // Max 2 items
    );
  };

  const handleStart = async () => {
    if (!name.trim()) {
      alert('Please enter a character name!');
      return;
    }

    setIsCreating(true);
    try {
      const user = await base44.auth.me();
      
      // Check if character already exists
      const existing = await base44.entities.Character.filter({ created_by: user.email });
      
      if (existing.length > 0) {
        // Character already exists, go to profile
        navigate('/Profile');
        return;
      }

      // Create new character
      await base44.entities.Character.create({
        seed,
        name: name.trim(),
        xp: 0,
        level: 1,
        badges: [],
        cosmetics: selectedItems,
        scanned_codes: [],
        loot_rolls: 0,
      });

      navigate('/Profile');
    } catch (error) {
      console.error('Error creating character:', error);
      alert('Failed to create character. Please try again.');
      setIsCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 p-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl border border-amber-500 bg-gray-900">
          <CardHeader className="bg-gray-900 text-white text-center p-8 border-b border-amber-500">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="inline-block mb-4"
            >
              <Sparkles className="w-16 h-16 mx-auto text-amber-400" />
            </motion.div>
            <CardTitle className="text-3xl font-bold mb-2 text-amber-400">Conference Quest</CardTitle>
            <p className="text-gray-400">Create Your Character</p>
          </CardHeader>
          
          <CardContent className="p-8 space-y-6 bg-gray-900">
            <div className="text-center">
              <CharacterAvatar seed={seed} level={1} cosmetics={selectedItems} size="large" />
            </div>
            
            <Button
              onClick={handleReroll}
              variant="outline"
              className="w-full"
              disabled={isCreating}
            >
              <Wand2 className="w-4 h-4 mr-2" />
              Reroll Character
            </Button>
            
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Character Name
              </label>
              <Input
                placeholder="Enter your character name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleStart()}
                className="text-lg"
                disabled={isCreating}
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Choose Starter Items (max 2)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {STARTER_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    disabled={isCreating}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedItems.includes(item.id)
                        ? 'border-amber-500 bg-amber-900 scale-105'
                        : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                    }`}
                  >
                    <div className="text-2xl mb-1">{item.icon}</div>
                    <div className="text-xs font-medium text-gray-300">{item.name}</div>
                  </button>
                ))}
              </div>
            </div>
            
            <Button
              onClick={handleStart}
              disabled={!name.trim() || isCreating}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white text-lg py-6"
            >
              {isCreating ? 'Creating...' : 'Start Your Quest'}
            </Button>
            
            <div className="text-xs text-gray-500 text-center pt-4 border-t border-gray-800">
              <p>Scan QR codes at sessions to level up and collect badges!</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}