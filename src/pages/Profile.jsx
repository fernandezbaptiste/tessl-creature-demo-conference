import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Trophy, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import CharacterAvatar from '../components/character/CharacterAvatar';
import XPBar from '../components/character/XPBar';
import BadgeGrid from '../components/character/BadgeGrid';
import QRScanner from '../components/character/QRScanner';
import ShareCard from '../components/character/ShareCard';
import EditCharacter from '../components/character/EditCharacter';

export default function ProfilePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => navigate('/Onboarding'));
  }, [navigate]);

  const { data: character, isLoading: loadingCharacter } = useQuery({
    queryKey: ['character', user?.email],
    queryFn: async () => {
      const chars = await base44.entities.Character.filter({ created_by: user.email });
      if (chars.length === 0) {
        navigate('/Onboarding');
        return null;
      }
      return chars[0];
    },
    enabled: !!user,
  });

  const { data: allBadges = [] } = useQuery({
    queryKey: ['badges'],
    queryFn: () => base44.entities.Badge.list(),
  });

  const earnedBadges = allBadges.filter(badge => character?.badges?.includes(badge.badge_id));

  const scanMutation = useMutation({
    mutationFn: async (code) => {
      const qrCodes = await base44.entities.QRCode.filter({ code });
      
      if (qrCodes.length === 0) {
        throw new Error('Invalid QR code');
      }
      
      const qrCode = qrCodes[0];
      
      if (character.scanned_codes.includes(code)) {
        throw new Error('Already scanned this code');
      }
      
      const newXP = character.xp + qrCode.xp_reward;
      const xpForNextLevel = character.level * 200;
      const newLevel = Math.floor(newXP / 200) + 1;
      const leveledUp = newLevel > character.level;
      
      const newBadges = [...character.badges];
      if (qrCode.badge_id && !newBadges.includes(qrCode.badge_id)) {
        newBadges.push(qrCode.badge_id);
      }
      
      const newCosmetics = [...character.cosmetics];
      if (leveledUp) {
        const cosmeticOptions = ['visor', 'jetpack', 'shield', 'energy', 'crystal', 'hoverboard', 'laser', 'antenna'];
        const newCosmetic = cosmeticOptions[Math.floor(Math.random() * cosmeticOptions.length)];
        if (!newCosmetics.includes(newCosmetic)) {
          newCosmetics.push(newCosmetic);
        }
      }
      
      await base44.entities.Character.update(character.id, {
        xp: newXP,
        level: newLevel,
        badges: newBadges,
        cosmetics: newCosmetics,
        scanned_codes: [...character.scanned_codes, code],
        loot_rolls: character.loot_rolls + (qrCode.gives_loot_roll ? 1 : 0),
      });
      
      return { success: true, leveledUp, xpGained: qrCode.xp_reward };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['character'] });
    },
    onError: (error) => {
      alert(error.message);
    },
  });

  const handleScan = async (code) => {
    try {
      const result = await scanMutation.mutateAsync(code);
      if (result.leveledUp) {
        alert(`🎉 Level Up! You reached level ${character.level + 1}!`);
      }
      return { success: true };
    } catch {
      return { success: false };
    }
  };

  const editMutation = useMutation({
    mutationFn: async (updates) => {
      await base44.entities.Character.update(character.id, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['character'] });
    },
  });

  const handleSaveEdit = async (updates) => {
    await editMutation.mutateAsync(updates);
  };

  if (loadingCharacter || !character) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          >
            <Sparkles className="w-12 h-12 text-amber-400 mx-auto" />
          </motion.div>
          <p className="mt-4 text-gray-400 font-code">Loading your character...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-2xl border border-amber-500 bg-gray-900">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-gray-100">{character.name}</h1>
              <div className="flex items-center gap-2 bg-amber-900 px-4 py-2 rounded-full border border-amber-500">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-amber-300 font-code">Level {character.level}</span>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <CharacterAvatar 
                seed={character.seed} 
                level={character.level} 
                cosmetics={character.cosmetics}
                size="medium"
              />
              
              <div className="flex-1 w-full">
                <XPBar currentXP={character.xp} level={character.level} />
                
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="bg-gray-800 rounded-lg p-3 text-center border border-amber-500">
                    <p className="text-2xl font-bold text-amber-400 font-code">{character.xp}</p>
                    <p className="text-xs text-gray-400">Total XP</p>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3 text-center border border-amber-500">
                    <p className="text-2xl font-bold text-amber-400 font-code">{character.badges.length}</p>
                    <p className="text-xs text-gray-400">Badges</p>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3 text-center border border-amber-500">
                    <p className="text-2xl font-bold text-amber-400 font-code">{character.scanned_codes.length}</p>
                    <p className="text-xs text-gray-400">Sessions</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="scan" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-4 bg-gray-900 border border-amber-500">
            <TabsTrigger value="scan" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">Scan QR</TabsTrigger>
            <TabsTrigger value="badges" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">Badges</TabsTrigger>
            <TabsTrigger value="edit" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">Edit</TabsTrigger>
            <TabsTrigger value="share" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">Share</TabsTrigger>
          </TabsList>
          
          <TabsContent value="scan">
            <QRScanner onScan={handleScan} isProcessing={scanMutation.isPending} />
          </TabsContent>
          
          <TabsContent value="badges">
            <Card className="shadow-lg bg-gray-900 border-amber-500">
              <CardContent className="p-6">
                <BadgeGrid badges={character.badges} allBadges={allBadges} />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="edit">
            <EditCharacter 
              character={character} 
              onSave={handleSaveEdit}
              isSaving={editMutation.isPending}
            />
          </TabsContent>
          
          <TabsContent value="share">
            <ShareCard character={character} badges={earnedBadges} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}