'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useEffect, useRef, useState } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  image: string;
  index: number;
  totalCards: number;
}

export function ServiceCard({ title, description, icon, image, index, totalCards }: ServiceCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '-100px 0px -100px 0px'
      }
    );

    const handleScroll = () => {
      if (!cardRef.current || !isVisible) return;
      
      const rect = cardRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const cardCenter = rect.top + rect.height / 2;
      const distanceFromCenter = Math.abs(windowHeight / 2 - cardCenter);
      const maxDistance = windowHeight / 2;
      const progress = Math.max(0, 1 - (distanceFromCenter / maxDistance));
      
      setScrollProgress(progress);

      // Update progress indicator
      const progressDots = document.querySelectorAll('[data-service-index]');
      progressDots.forEach((dot, dotIndex) => {
        if (dotIndex === index) {
          dot.classList.add('bg-emerald-500', 'w-3', 'h-3');
          dot.classList.remove('bg-gray-300', 'w-2', 'h-2');
        } else {
          dot.classList.remove('bg-emerald-500', 'w-3', 'h-3');
          dot.classList.add('bg-gray-300', 'w-2', 'h-2');
        }
      });
    };

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial calculation

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isVisible, index]);

  // Calculate stacking effect
  const stackOffset = index * 20; // Each card is offset by 20px
  const translateY = isVisible 
    ? Math.max(0, (1 - scrollProgress) * stackOffset)
    : stackOffset;
  
  const scale = isVisible 
    ? 0.95 + (scrollProgress * 0.05) // Scale from 0.95 to 1.0
    : 0.95;
  
  const opacity = isVisible ? scrollProgress : 0;
  const zIndex = totalCards - index; // Higher cards have higher z-index

  return (
    <div
      ref={cardRef}
      className="sticky top-20 transition-all duration-300 ease-out"
      style={{
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity: opacity,
        zIndex: zIndex,
        height: isVisible ? 'auto' : '1px',
        overflow: 'hidden'
      }}
      data-service-card={index}
    >
      <Card className="group hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 border-0 shadow-xl relative overflow-hidden backdrop-blur-sm bg-white/95">
        {/* Image section with overlay */}
        <div className="relative h-56 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          {/* Floating icon overlay */}
          <div className="absolute top-6 right-6 w-16 h-16 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-500">
            <span className="text-3xl">{icon}</span>
          </div>
          
          {/* Card number indicator */}
          <div className="absolute top-6 left-6 w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
            {index + 1}
          </div>
        </div>
        
        {/* Content section */}
        <div className="relative z-10">
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/30 to-gray-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/20 to-transparent rounded-bl-full"></div>
          
          <CardHeader className="relative z-10 pb-3 pt-6">
            <CardTitle className="text-2xl group-hover:text-emerald-600 transition-colors duration-500 font-bold">
              {title}
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 pt-0">
            <CardDescription className="text-gray-700 leading-relaxed text-lg">
              {description}
            </CardDescription>
            <div className="mt-6 flex items-center justify-between">
              <Badge variant="outline" className="text-sm border-emerald-300 text-emerald-700 hover:bg-emerald-50 transition-colors px-4 py-2">
                Explore Service →
              </Badge>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-500 font-medium">Active</span>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </div>
  );
}