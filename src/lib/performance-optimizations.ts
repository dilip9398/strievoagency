// Performance optimization utilities

// Image optimization with lazy loading
export const optimizeImageLoading = () => {
  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
      img.setAttribute('loading', 'lazy');
    });
  } else {
    // Fallback for browsers that don't support lazy loading
    // Implement Intersection Observer for lazy loading
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          img.src = img.dataset.src || img.src;
          img.classList.remove('lazy');
          observer.unobserve(img);
        }
      });
    });

    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => {
      imageObserver.observe(img);
    });
  }
};

// Debounce function for performance
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle function for performance
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Performance monitoring
export const measurePerformance = (name: string, fn: () => void) => {
  if (typeof window !== 'undefined' && 'performance' in window) {
    const start = performance.now();
    fn();
    const end = performance.now();
    const duration = end - start;
    
    // Log performance metrics in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`${name} took ${duration.toFixed(2)}ms`);
    }
    
    return duration;
  }
  fn();
  return 0;
};

// Optimized scroll event handler
export const createOptimizedScrollHandler = (callback: () => void) => {
  return throttle(callback, 16); // 60fps
};

// Memory optimization - cleanup event listeners
export const createCleanupManager = () => {
  const cleanupCallbacks: Array<() => void> = [];
  
  const addCleanup = (callback: () => void) => {
    cleanupCallbacks.push(callback);
  };
  
  const cleanup = () => {
    cleanupCallbacks.forEach(callback => callback());
    cleanupCallbacks.length = 0;
  };
  
  return { addCleanup, cleanup };
};

// Optimized resize handler
export const createOptimizedResizeHandler = (callback: () => void) => {
  return debounce(callback, 100);
};

// Preload critical resources
export const preloadCriticalResources = (resources: string[]) => {
  if (typeof window === 'undefined') return;
  
  resources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = resource;
    link.as = resource.endsWith('.js') ? 'script' : 'style';
    document.head.appendChild(link);
  });
};

// RequestIdleCallback for non-critical tasks
export const scheduleIdleTask = (callback: () => void) => {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(callback);
  } else {
    setTimeout(callback, 1);
  }
};