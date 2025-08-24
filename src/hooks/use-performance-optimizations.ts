'use client';

import { useEffect, useRef, useCallback } from 'react';
import { 
  optimizeImageLoading, 
  createOptimizedScrollHandler, 
  createOptimizedResizeHandler,
  createCleanupManager,
  scheduleIdleTask 
} from '@/lib/performance-optimizations';

export function usePerformanceOptimizations() {
  const cleanupManager = useRef(createCleanupManager());
  const hasInitialized = useRef(false);

  const initializeOptimizations = useCallback(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    // Initialize image lazy loading
    optimizeImageLoading();

    // Add optimized scroll listener for animations
    const handleScroll = createOptimizedScrollHandler(() => {
      // Trigger scroll-based animations
      document.dispatchEvent(new CustomEvent('optimized-scroll'));
    });

    const handleResize = createOptimizedResizeHandler(() => {
      // Handle resize events efficiently
      document.dispatchEvent(new CustomEvent('optimized-resize'));
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    // Add cleanup
    cleanupManager.current.addCleanup(() => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    });

    // Schedule non-critical tasks
    scheduleIdleTask(() => {
      // Load non-critical analytics or tracking scripts
      console.log('Non-critical tasks loaded');
    });

  }, []);

  useEffect(() => {
    initializeOptimizations();
    
    return () => {
      cleanupManager.current.cleanup();
    };
  }, [initializeOptimizations]);

  return {
    initializeOptimizations,
    scheduleIdleTask
  };
}