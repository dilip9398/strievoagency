'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollReveal } from './scroll-reveal';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';

interface PortfolioCardProps {
  title: string;
  category: string;
  description: string;
  index: number;
  imageUrl?: string;
  projectUrl?: string;
}

export function PortfolioCard({ title, category, description, index, imageUrl, projectUrl }: PortfolioCardProps) {
  const [imageError, setImageError] = useState<boolean>(false);

  // Handle image load error
  const handleImageError = () => {
    console.error(`Failed to load image for ${title}:`, imageUrl);
    setImageError(true);
  };

  // Handle image load success
  const handleImageLoad = () => {
    console.log(`Successfully loaded image for ${title}:`, imageUrl);
  };

  // Reset error state when image URL changes
  useEffect(() => {
    setImageError(false);
    console.log(`PortfolioCard: ${title} - imageUrl: ${imageUrl}`);
  }, [imageUrl, title]);

  return (
    <ScrollReveal direction="up" delay={index * 150}>
      {projectUrl ? (
        <a 
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block group hover:shadow-2xl transition-all duration-700 hover:-translate-y-3"
        >
          <Card className="border-0 shadow-lg overflow-hidden h-full">
            {/* Image section */}
            <div className="relative h-56 overflow-hidden">
              {imageUrl && !imageError ? (
                <>
                  <img 
                    src={imageUrl} 
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={handleImageError}
                    onLoad={handleImageLoad}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </>
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500 group-hover:scale-110 transition-transform duration-700"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {imageError && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <div className="text-white text-xs text-center px-2">
                        Image failed to load
                      </div>
                    </div>
                  )}
                </>
              )}
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Badge className="bg-white/90 text-gray-900 hover:bg-white">
                  View Project
                </Badge>
              </div>
            </div>
            
            <CardHeader className="relative z-10 pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl group-hover:text-emerald-600 transition-colors duration-300 line-clamp-2">
                  {title}
                </CardTitle>
                <Badge variant="secondary" className="text-xs shrink-0 ml-2">
                  {category}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="relative z-10 pt-0">
              <CardDescription className="text-gray-600 leading-relaxed line-clamp-3">
                {description}
              </CardDescription>
            </CardContent>
          </Card>
        </a>
      ) : (
        <Card className="group hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 border-0 shadow-lg overflow-hidden">
          {/* Image section */}
          <div className="relative h-56 overflow-hidden">
            {imageUrl && !imageError ? (
              <>
                <img 
                  src={imageUrl} 
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={handleImageError}
                  onLoad={handleImageLoad}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500 group-hover:scale-110 transition-transform duration-700"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {imageError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="text-white text-xs text-center px-2">
                      Image failed to load
                    </div>
                  </div>
                )}
              </>
            )}
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <Badge className="bg-white/90 text-gray-900 hover:bg-white">
                View Project
              </Badge>
            </div>
          </div>
          
          <CardHeader className="relative z-10 pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-xl group-hover:text-emerald-600 transition-colors duration-300 line-clamp-2">
                {title}
              </CardTitle>
              <Badge variant="secondary" className="text-xs shrink-0 ml-2">
                {category}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="relative z-10 pt-0">
            <CardDescription className="text-gray-600 leading-relaxed line-clamp-3">
              {description}
            </CardDescription>
          </CardContent>
        </Card>
      )}
    </ScrollReveal>
  );
}