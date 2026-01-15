import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Wand2, Save } from 'lucide-react';
import CharacterAvatar from './CharacterAvatar';

const STARTER_ITEMS = [
  { id: 'visor', name: 'Tech Visor', icon: '🕶️' },
  { id: 'jetpack', name: 'Jetpack', icon: '🚀' },
  { id: 'hoverboard', name: 'Hoverboard', icon: '🛹' },
  { id: 'shield', name: 'Energy Shield', icon: '🛡️' },
  { id: 'crystal', name: 'Power Crystal', icon: '💎' },
  { id: 'laser', name: 'Laser Blaster', icon: '🔫' },
  { id: 'antenna', name: 'Antenna', icon: '📡' },
  { id: 'energy', name: 'Energy Core', icon: '⚡' },
];

function generateSeed() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export default function EditCharacter({ character, onSave, isSaving }) {
  const [name, setName] = useState(character.name);
  const [seed, setSeed] = useState(character.seed);
  const [selectedItems, setSelectedItems] = useState(character.cosmetics || []);

  const handleReroll = () => {
    setSeed(generateSeed());
  };

  const toggleItem = (itemId) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId].slice(0, 3) // Max 3 items
    );
  };

  const handleSave = () => {
    onSave({
      name: name.trim(),
      seed,
      cosmetics: selectedItems,
    });
  };

  const hasChanges = name !== character.name || seed !== character.seed || 
    JSON.stringify(selectedItems.sort()) !== JSON.stringify((character.cosmetics || []).sort());

  return (
    <Card className="shadow-lg bg-gray-900 border-purple-600">
      <CardContent className="p-6 space-y-6">
        <div className="text-center">
          <CharacterAvatar seed={seed} level={character.level} cosmetics={selectedItems} size="large" />
        </div>
        
        <Button
          onClick={handleReroll}
          variant="outline"
          className="w-full"
          disabled={isSaving}
        >
          <Wand2 className="w-4 h-4 mr-2" />
          Reroll Appearance
        </Button>
        
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Character Name
          </label>
          <Input
            placeholder="Enter character name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-lg"
            disabled={isSaving}
          />
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Select Items (max 3)
          </label>
          <div className="grid grid-cols-4 gap-2">
            {STARTER_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleItem(item.id)}
                disabled={isSaving}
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
          onClick={handleSave}
          disabled={!hasChanges || !name.trim() || isSaving}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white"
          size="lg"
        >
          <Save className="w-5 h-5 mr-2" />
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </CardContent>
    </Card>
  );
}