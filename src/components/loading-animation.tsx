'use client';

import { useEffect, useState } from 'react';

export function LoadingAnimation() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Reduced loading time for better user experience
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      <div className="text-center">
        {/* Simple digital ring */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          {/* Outer ring */}
          <div className="absolute inset-0 border-2 border-green-400 rounded-full animate-pulse"></div>
          
          {/* Inner ring */}
          <div className="absolute inset-4 border border-green-400 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
          </div>
          
          {/* Rotating line */}
          <div className="absolute inset-0 border-2 border-transparent border-t-green-400 rounded-full animate-spin"></div>
        </div>
        
        {/* Simple digital text */}
        <div className="text-green-400 font-mono text-lg tracking-widest mb-2">
          STRIEVO
        </div>
        
        <div className="text-green-400 font-mono text-sm opacity-60">
          DIGITAL AGENCY
        </div>
      </div>
    </div>
  );
}