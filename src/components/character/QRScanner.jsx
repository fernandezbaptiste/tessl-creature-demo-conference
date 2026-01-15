import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { QrCode, Gift, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QRScanner({ onScan, isProcessing }) {
  const [code, setCode] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleScan = async () => {
    if (!code.trim()) return;
    
    const result = await onScan(code.trim());
    if (result.success) {
      setShowSuccess(true);
      setCode('');
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  return (
    <Card className="shadow-lg border border-amber-500 bg-gray-900">
      <CardHeader className="bg-gray-900 text-white border-b border-amber-500">
        <CardTitle className="flex items-center gap-2">
          <QrCode className="w-6 h-6 text-amber-400" />
          Scan Session QR Code
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Enter QR code..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleScan()}
            className="flex-1"
          />
          <Button 
            onClick={handleScan} 
            disabled={!code.trim() || isProcessing}
            className="bg-amber-600 hover:bg-amber-700"
          >
            {isProcessing ? 'Scanning...' : 'Scan'}
          </Button>
        </div>
        
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-green-900 border-2 border-green-500 rounded-lg p-4 flex items-center gap-3"
            >
              <Gift className="w-6 h-6 text-green-400" />
              <div>
                <p className="font-bold text-green-300">Success!</p>
                <p className="text-sm text-green-400">XP and rewards claimed!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="text-sm text-gray-400 text-center pt-2 border-t border-gray-800">
          <p className="flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
            Scan QR codes at the end of sessions to earn XP & badges
          </p>
        </div>
      </CardContent>
    </Card>
  );
}