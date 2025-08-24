'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

interface InteractiveServiceCardProps {
  title: string;
  description: string;
  icon: string;
  color: string;
  size: 'large' | 'medium';
  features: string[];
  badge: string;
  index: number;
}

export function InteractiveServiceCard({
  title,
  description,
  icon,
  color,
  size,
  features,
  badge,
  index
}: InteractiveServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const colorClasses = {
    emerald: {
      bg: 'from-emerald-100 to-emerald-200',
      border: 'border-emerald-200',
      text: 'text-emerald-600',
      hover: 'hover:bg-emerald-50',
      badge: 'bg-emerald-100 text-emerald-700'
    },
    blue: {
      bg: 'from-blue-100 to-blue-200',
      border: 'border-blue-200',
      text: 'text-blue-600',
      hover: 'hover:bg-blue-50',
      badge: 'bg-blue-100 text-blue-700'
    },
    purple: {
      bg: 'from-purple-100 to-purple-200',
      border: 'border-purple-200',
      text: 'text-purple-600',
      hover: 'hover:bg-purple-50',
      badge: 'bg-purple-100 text-purple-700'
    },
    orange: {
      bg: 'from-orange-100 to-orange-200',
      border: 'border-orange-200',
      text: 'text-orange-600',
      hover: 'hover:bg-orange-50',
      badge: 'bg-orange-100 text-orange-700'
    },
    pink: {
      bg: 'from-pink-100 to-pink-200',
      border: 'border-pink-200',
      text: 'text-pink-600',
      hover: 'hover:bg-pink-50',
      badge: 'bg-pink-100 text-pink-700'
    },
    indigo: {
      bg: 'from-indigo-100 to-indigo-200',
      border: 'border-indigo-200',
      text: 'text-indigo-600',
      hover: 'hover:bg-indigo-50',
      badge: 'bg-indigo-100 text-indigo-700'
    },
    red: {
      bg: 'from-red-100 to-red-200',
      border: 'border-red-200',
      text: 'text-red-600',
      hover: 'hover:bg-red-50',
      badge: 'bg-red-100 text-red-700'
    },
    green: {
      bg: 'from-green-100 to-green-200',
      border: 'border-green-200',
      text: 'text-green-600',
      hover: 'hover:bg-green-50',
      badge: 'bg-green-100 text-green-700'
    },
    yellow: {
      bg: 'from-yellow-100 to-yellow-200',
      border: 'border-yellow-200',
      text: 'text-yellow-600',
      hover: 'hover:bg-yellow-50',
      badge: 'bg-yellow-100 text-yellow-700'
    },
    teal: {
      bg: 'from-teal-100 to-teal-200',
      border: 'border-teal-200',
      text: 'text-teal-600',
      hover: 'hover:bg-teal-50',
      badge: 'bg-teal-100 text-teal-700'
    }
  };

  const currentColor = colorClasses[color as keyof typeof colorClasses] || colorClasses.emerald;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative bg-white rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border ${currentColor.border} ${currentColor.hover} overflow-hidden h-full min-h-[300px] sm:min-h-[350px]`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Animated background */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${currentColor.bg} opacity-0`}
        animate={{ opacity: isHovered ? 0.1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Content */}
      <div className="relative p-4 sm:p-6 h-full flex flex-col justify-between">
        <div>
          {/* Icon with animation */}
          <motion.div
            className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${currentColor.bg} rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-md`}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              className="text-2xl sm:text-3xl"
              animate={{ scale: isHovered ? 1.2 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {icon}
            </motion.span>
          </motion.div>

          <div className="mb-3 sm:mb-4">
            <Badge className={`${currentColor.badge} mb-2 sm:mb-3 text-xs`}>
              {badge}
            </Badge>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 leading-tight">
              {title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
              {description}
            </p>
          </div>

          {/* Expandable features */}
          <motion.div
            className="overflow-hidden"
            initial={{ height: 0 }}
            animate={{ height: isExpanded ? 'auto' : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="pt-3 sm:pt-4 border-t border-gray-100">
              <h4 className="text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Key Features:</h4>
              <div className="space-y-1 sm:space-y-2">
                {features.slice(0, isExpanded ? features.length : 3).map((feature, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className={`w-1 h-1 sm:w-1.5 sm:h-1.5 ${currentColor.text.replace('text-', 'bg-')} rounded-full`} />
                    <span className="text-xs text-gray-600">{feature}</span>
                  </motion.div>
                ))}
                {features.length > 3 && !isExpanded && (
                  <div className="text-xs text-gray-400 ml-3">
                    +{features.length - 3} more features
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive footer */}
        <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-50">
          <motion.div
            className={`flex items-center gap-1 sm:gap-2 ${currentColor.text} font-medium text-xs sm:text-sm`}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <span>{isExpanded ? 'Show less' : 'Learn more'}</span>
            <motion.svg
              className="w-3 h-3 sm:w-4 sm:h-4"
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </motion.div>
          
          <motion.div
            className="text-xs text-gray-400"
            animate={{ opacity: isHovered ? 1 : 0.7 }}
          >
            Service
          </motion.div>
        </div>
      </div>

      {/* Floating particles effect - Only on larger screens */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none hidden sm:block">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-1 h-1 ${currentColor.text.replace('text-', 'bg-')} rounded-full opacity-60`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1, 0], opacity: [0, 0.6, 0] }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: 1
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}