'use client'
import { useEffect, useState } from 'react';

export function BackgroundBlobs() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-screen overflow-hidden -z-10">
      <div className="absolute top-0 -left-24 w-72 h-72 lg:w-96 lg:h-96 bg-secondary/30 rounded-full filter blur-3xl opacity-40 animate-blob"></div>
      <div className="absolute top-0 -right-24 w-72 h-72 lg:w-96 lg:h-96 bg-primary/30 rounded-full filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-24 left-20 w-72 h-72 lg:w-96 lg:h-96 bg-accent/30 rounded-full filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
       <div className="absolute -bottom-24 -right-24 w-72 h-72 lg:w-96 lg:h-96 bg-primary/20 rounded-full filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
    </div>
  );
}
