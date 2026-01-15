import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-950">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        
        .font-code {
          font-family: 'JetBrains Mono', 'Courier New', monospace;
        }
        
        * {
          scrollbar-width: thin;
          scrollbar-color: #f59e0b #1f2937;
        }
        
        *::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        *::-webkit-scrollbar-track {
          background: #1f2937;
        }
        
        *::-webkit-scrollbar-thumb {
          background: #f59e0b;
          border-radius: 4px;
        }
        
        *::-webkit-scrollbar-thumb:hover {
          background: #d97706;
        }
      `}</style>
      {children}
    </div>
  );
}