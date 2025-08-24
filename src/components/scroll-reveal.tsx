'use client';

import { ReactNode } from 'react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { cn } from '@/lib/utils';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  delay?: number;
  threshold?: number;
}

export function ScrollReveal({ 
  children, 
  className, 
  direction = 'up', 
  delay = 0,
  threshold = 0.1
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal(threshold);

  const getTransformClass = () => {
    if (isVisible) return 'transform-none opacity-100';
    
    switch (direction) {
      case 'left':
        return 'transform -translate-x-32 opacity-0';
      case 'right':
        return 'transform translate-x-32 opacity-0';
      default:
        return 'transform translate-y-32 opacity-0';
    }
  };

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-300 ease-out',
        getTransformClass(),
        className
      )}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : '0ms'
      }}
    >
      {children}
    </div>
  );
}