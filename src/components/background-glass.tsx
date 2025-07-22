
'use client';
import { useEffect, useState } from 'react';

export function BackgroundGlass() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-screen overflow-hidden -z-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="jumbo absolute -inset-[10px] opacity-20"></div>
      </div>
    </div>
  );
}
