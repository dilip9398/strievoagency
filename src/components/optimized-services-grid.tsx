'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { InteractiveServiceCard } from './interactive-service-card';

interface Service {
  title: string;
  description: string;
  icon: string;
  color: string;
  size: 'large' | 'medium';
  features: string[];
  badge: string;
}

interface OptimizedServicesGridProps {
  services: Service[];
  itemsPerPage?: number;
}

export function OptimizedServicesGrid({ services, itemsPerPage = 6 }: OptimizedServicesGridProps) {
  const [visibleItems, setVisibleItems] = useState(itemsPerPage);
  const [isLoading, setIsLoading] = useState(false);

  // Memoized load more function
  const loadMore = useCallback(() => {
    if (isLoading || visibleItems >= services.length) return;
    
    setIsLoading(true);
    
    // Simulate loading delay for better UX
    setTimeout(() => {
      setVisibleItems(prev => Math.min(prev + itemsPerPage, services.length));
      setIsLoading(false);
    }, 300);
  }, [isLoading, visibleItems, services.length, itemsPerPage]);

  // Reset visible items when services change
  useEffect(() => {
    setVisibleItems(itemsPerPage);
  }, [services, itemsPerPage]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading && visibleItems < services.length) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const sentinel = document.getElementById('load-more-sentinel');
    if (sentinel) {
      observer.observe(sentinel);
    }

    return () => {
      if (sentinel) {
        observer.unobserve(sentinel);
      }
    };
  }, [loadMore, isLoading, visibleItems, services.length]);

  const visibleServices = services.slice(0, visibleItems);
  const hasMore = visibleItems < services.length;

  return (
    <div className="space-y-8">
      {/* Services Grid with staggered animation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {visibleServices.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.5, 
              delay: Math.min(index * 0.05, 0.5) // Cap the delay for better performance
            }}
          >
            <InteractiveServiceCard
              title={service.title}
              description={service.description}
              icon={service.icon}
              color={service.color}
              size={service.size}
              features={service.features}
              badge={service.badge}
              index={index}
            />
          </motion.div>
        ))}
      </div>

      {/* Load More Section */}
      {hasMore && (
        <div className="text-center space-y-4">
          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center"
            >
              <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            </motion.div>
          )}

          {/* Load More Button */}
          {!isLoading && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={loadMore}
              className="px-6 py-3 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Load More Services
            </motion.button>
          )}

          {/* Sentinel for infinite scroll */}
          <div id="load-more-sentinel" className="h-4" />
        </div>
      )}

      {/* All loaded indicator */}
      {!hasMore && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
            <span>✓</span>
            <span>All services loaded</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}