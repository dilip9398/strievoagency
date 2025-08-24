'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollReveal } from '@/components/scroll-reveal';
import { ServiceCard } from '@/components/service-card';
import { PortfolioCard } from '@/components/portfolio-card';
import { AnimatedCounter } from '@/components/animated-counter';
import { Navbar } from '@/components/navbar';
import { FAQSection } from '@/components/faq-section';
import { CopyEmail } from '@/components/copy-email';
import { LoadingAnimation } from '@/components/loading-animation';

import { InteractiveServiceCard } from '@/components/interactive-service-card';
import { OptimizedServicesGrid } from '@/components/optimized-services-grid';
import { usePerformanceOptimizations } from '@/hooks/use-performance-optimizations';
import { useState, useEffect } from 'react';

import { Target, Users, Zap, Heart } from 'lucide-react';

interface Service {
  title: string;
  description: string;
  icon: string;
  color: string;
  size: 'large' | 'medium';
  features: string[];
  badge: string;
}

export default function Home() {
  const { initializeOptimizations } = usePerformanceOptimizations();

  useEffect(() => {
    initializeOptimizations();
  }, [initializeOptimizations]);

  const services: Service[] = [
    {
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies that combine data-driven insights with creative excellence to boost your online presence and accelerate business growth across all digital channels.",
      icon: "📈",
      color: "emerald",
      size: "large",
      features: ["SEO & SEM Optimization", "Performance Analytics", "Conversion Rate Optimization", "Multi-channel Campaigns", "ROI Tracking & Reporting"],
      badge: "FEATURED SERVICE"
    },
    {
      title: "Web Development",
      description: "Custom web solutions that blend stunning design with powerful functionality, creating responsive, fast, and user-friendly experiences that convert visitors into loyal customers.",
      icon: "💻",
      color: "blue",
      size: "medium",
      features: ["Responsive Design", "E-commerce Solutions", "Progressive Web Apps", "API Integration", "Performance Optimization"],
      badge: "TECHNOLOGY"
    },
    {
      title: "Social Media Marketing",
      description: "Strategic social media management that builds authentic connections, drives meaningful engagement, and creates viral moments that amplify your brand's reach and impact.",
      icon: "📱",
      color: "purple",
      size: "medium",
      features: ["Content Strategy", "Community Management", "Influencer Partnerships", "Paid Social Campaigns", "Social Analytics"],
      badge: "ENGAGEMENT"
    },
    {
      title: "Content Creation",
      description: "Compelling storytelling and content strategy that captivates audiences, builds trust, and drives action through carefully crafted narratives across all digital platforms.",
      icon: "✍️",
      color: "orange",
      size: "large",
      features: ["Brand Storytelling", "Video Production", "Copywriting", "Visual Design", "Content Strategy"],
      badge: "CREATIVE SERVICES"
    },
    {
      title: "Brand Visibility",
      description: "Strategic brand positioning and visibility campaigns that cut through the noise, establish authority, and create memorable impressions that resonate with your target audience.",
      icon: "🎯",
      color: "pink",
      size: "medium",
      features: ["Brand Strategy", "Market Research", "Competitive Analysis", "Brand Identity", "Positioning Strategy"],
      badge: "BRANDING"
    },
    {
      title: "Email Marketing",
      description: "Personalized email campaigns that nurture leads, build relationships, and drive conversions through targeted messaging and automated customer journeys.",
      icon: "📧",
      color: "indigo",
      size: "medium",
      features: ["Email Automation", "Segmentation", "A/B Testing", "Personalization", "Analytics & Reporting"],
      badge: "AUTOMATION"
    },
    {
      title: "Video Production",
      description: "Professional video content that tells your brand story, showcases your products, and engages audiences through cinematic quality and compelling narratives.",
      icon: "🎬",
      color: "red",
      size: "medium",
      features: ["Corporate Videos", "Product Demos", "Social Media Content", "Animation", "Post-Production"],
      badge: "MULTIMEDIA"
    },
    {
      title: "SEO Optimization",
      description: "Advanced search engine optimization techniques that improve your website's visibility, drive organic traffic, and secure top rankings for competitive keywords.",
      icon: "🔍",
      color: "green",
      size: "medium",
      features: ["Technical SEO", "Content Optimization", "Link Building", "Local SEO", "Voice Search Optimization"],
      badge: "SEO"
    },
    {
      title: "PPC Advertising",
      description: "Strategic pay-per-click campaigns that maximize your advertising budget, drive qualified leads, and deliver measurable ROI across all major platforms.",
      icon: "🎯",
      color: "yellow",
      size: "medium",
      features: ["Google Ads", "Social Media Ads", "Display Advertising", "Remarketing", "Campaign Optimization"],
      badge: "ADVERTISING"
    },
    {
      title: "Analytics & Insights",
      description: "Comprehensive data analysis and reporting that transforms raw metrics into actionable insights, helping you make informed decisions and optimize your digital strategy.",
      icon: "📊",
      color: "teal",
      size: "medium",
      features: ["Web Analytics", "Conversion Tracking", "Custom Dashboards", "A/B Testing", "Performance Reporting"],
      badge: "ANALYTICS"
    }
  ];

  const portfolioItems = [
    {
      title: "Anchor Gym",
      category: "Web Development",
      description: "Modern fitness website with state-of-the-art design and user experience for Anchor Strength gym",
      imageUrl: "/anchor.png",
      projectUrl: "https://dilip9398.github.io/anchorstrenght/"
    },
    {
      title: "E-commerce Store",
      category: "E-commerce",
      description: "Elegant e-commerce website featuring modern design and seamless shopping experience for online retail",
      imageUrl: "/e-commerce.png",
      projectUrl: "https://bharath200578.github.io/cosmotics/cosmetics/"
    },
    {
      title: "Hickey Café",
      category: "Brand Identity",
      description: "Sophisticated brand identity design for Hickey Café featuring elegant visual elements and cohesive brand experience",
      imageUrl: "/hickey.png",
      projectUrl: "https://bharath200578.github.io/cafe/Elegant-Caf%C3%A9-Design-Page.html"
    },
    {
      title: "Cozy Corner Cafe",
      category: "Brand Identity",
      description: "Warm and inviting brand identity design for Cozy Corner Cafe, creating a welcoming atmosphere with charming visual elements",
      imageUrl: "/cozy.png",
      projectUrl: "https://cozycornercafefirstlook.netlify.app/"
    },
    {
      title: "Book the Table & CRM",
      category: "Web Development",
      description: "Comprehensive table booking and customer relationship management system for cafes and restaurants, featuring real-time reservations and customer analytics",
      imageUrl: "/crm.png",
      projectUrl: "https://github.com/bharath200578/cafe"
    }
  ];

  return (
    <>
      <LoadingAnimation />
      <div className="min-h-screen bg-[#fafafa]">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 sm:pt-18 md:pt-20 lg:pt-24 bg-[#fafafa]">
        {/* Advanced background elements - Hidden on mobile for performance */}
        <div className="absolute inset-0 hidden sm:block">
          {/* Gradient orbs */}
          <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-200 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-1/2 right-10 w-96 h-96 bg-gray-200 rounded-full filter blur-3xl opacity-15 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-emerald-100 rounded-full filter blur-3xl opacity-25 animate-pulse" style={{animationDelay: '2s'}}></div>
          
          {/* Geometric shapes */}
          <div className="absolute top-20 right-20 w-16 h-16 border-2 border-emerald-300 transform rotate-45 opacity-30"></div>
          <div className="absolute bottom-32 left-20 w-12 h-12 border-2 border-gray-300 transform rotate-12 opacity-40"></div>
          <div className="absolute top-1/3 left-1/4 w-8 h-8 bg-emerald-400 rounded-full opacity-20"></div>
          <div className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-gray-400 rounded-full opacity-30"></div>
          
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="h-full w-full" style={{
              backgroundImage: `linear-gradient(to right, #d1d5db 1px, transparent 1px), linear-gradient(to bottom, #d1d5db 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}></div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 md:gap-8 items-center min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-4.5rem)] md:min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-6rem)]">
            {/* Left side - Main content */}
            <div className="lg:col-span-7 text-center lg:text-left">
              {/* Design tags floating around */}
              <div className="relative mb-8 lg:mb-12 min-h-[120px] lg:min-h-[140px]">
                {/* Floating tags */}
                <div className="absolute -top-4 -left-4 lg:-top-8 lg:-left-12 animate-float">
                  <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium border border-emerald-200 whitespace-nowrap">
                    INNOVATION
                  </span>
                </div>
                <div className="absolute top-0 -right-4 lg:top-4 lg:-right-16 animate-float" style={{animationDelay: '0.5s'}}>
                  <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium border border-gray-200 whitespace-nowrap">
                    GROWTH
                  </span>
                </div>
                <div className="absolute -bottom-4 left-8 lg:-bottom-8 lg:left-16 animate-float" style={{animationDelay: '1s'}}>
                  <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium border border-emerald-200 whitespace-nowrap">
                    DIGITAL
                  </span>
                </div>
                <div className="absolute bottom-0 -right-8 lg:bottom-4 lg:-right-20 animate-float" style={{animationDelay: '1.5s'}}>
                  <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium border border-gray-200 whitespace-nowrap">
                    STRATEGY
                  </span>
                </div>
                <div className="absolute -top-2 left-1/3 lg:-top-6 lg:left-1/3 animate-float" style={{animationDelay: '0.3s'}}>
                  <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium border border-blue-200 whitespace-nowrap">
                    CREATIVITY
                  </span>
                </div>
                <div className="absolute -bottom-2 right-1/4 lg:-bottom-6 lg:right-1/4 animate-float" style={{animationDelay: '1.2s'}}>
                  <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium border border-purple-200 whitespace-nowrap">
                    RESULTS
                  </span>
                </div>
                
                {/* Main branding */}
                <div className="relative">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-4 lg:mb-6 tracking-tight leading-none">
                    STRIEVO
                  </h1>
                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center lg:justify-start gap-2 sm:gap-3 md:gap-4 lg:gap-6 mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-emerald-600">AGENCY</h2>
                    <div className="hidden sm:block lg:hidden xl:block w-px h-8 sm:h-10 md:h-12 lg:h-16 bg-gradient-to-b from-emerald-400 to-gray-300"></div>
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-medium text-gray-700">Digital Marketing</h3>
                  </div>
                </div>
              </div>
              
              {/* Value proposition */}
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-600 mb-4 sm:mb-6 lg:mb-8 leading-relaxed font-light max-w-3xl lg:max-w-none">
                Transform your digital presence into 
                <span className="text-emerald-600 font-semibold"> measurable growth</span>
              </p>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-500 mb-8 sm:mb-10 lg:mb-12 max-w-2xl lg:max-w-none">
                We craft compelling brand experiences that drive results and elevate businesses to new heights
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 sm:gap-4 lg:gap-6 justify-center lg:justify-start mb-10 sm:mb-12 lg:mb-16">
                <a 
                  href="https://wa.me/9121905973?text=Hi%20Strievo%20Agency!%20I'm%20interested%20in%20your%20digital%20marketing%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block group"
                >
                  <Button size="lg" className="bg-emerald-600 group-hover:bg-emerald-700 text-white text-base sm:text-lg md:text-xl px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 transform group-hover:scale-105 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                    Start Your Journey
                  </Button>
                </a>
                <a 
                  href="#works"
                  className="inline-block group"
                >
                  <Button variant="outline" size="lg" className="text-base sm:text-lg md:text-xl px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 border-2 border-emerald-600 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-105">
                    View Our Work
                  </Button>
                </a>
              </div>
              
              {/* Trust indicators */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 lg:gap-8 text-gray-500">
                <div className="flex items-center gap-2 lg:gap-3">
                  <div className="w-2 h-2 lg:w-3 lg:h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-xs sm:text-sm lg:text-base">5+ Happy Clients</span>
                </div>
                <div className="flex items-center gap-2 lg:gap-3">
                  <div className="w-2 h-2 lg:w-3 lg:h-3 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                  <span className="text-xs sm:text-sm lg:text-base">1+ Year Experience</span>
                </div>
                <div className="flex items-center gap-2 lg:gap-3">
                  <div className="w-2 h-2 lg:w-3 lg:h-3 bg-emerald-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                  <span className="text-xs sm:text-sm lg:text-base">24/7 Support</span>
                </div>
              </div>
            </div>
            
            {/* Right side - Visual elements */}
            <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none">
                {/* Main visual card */}
                <div className="bg-white/80 backdrop-blur-sm p-4 sm:p-6 lg:p-8 rounded-3xl shadow-2xl border border-gray-100 transform rotate-3 hover:rotate-0 transition-transform duration-500 w-full">
                  <div className="space-y-3 sm:space-y-4 lg:space-y-6">
                    {/* Service highlights */}
                                          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                          <span className="text-base sm:text-lg lg:text-xl">📈</span>
                        </div>
                                              <div>
                          <h4 className="font-semibold text-gray-900 text-xs sm:text-sm lg:text-base">Growth Strategy</h4>
                          <p className="text-xs lg:text-sm text-gray-500">Data-driven results</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3 lg:gap-4">
                      <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span className="text-lg lg:text-xl">🎯</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm lg:text-base">Brand Identity</h4>
                        <p className="text-xs lg:text-sm text-gray-500">Memorable experiences</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 lg:gap-4">
                      <div className="w-8 h-8 lg:w-10 lg:h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                        <span className="text-lg lg:text-xl">💡</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm lg:text-base">Innovation</h4>
                        <p className="text-xs lg:text-sm text-gray-500">Creative solutions</p>
                      </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="pt-3 sm:pt-4 lg:pt-6 border-t border-gray-200">
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="text-center">
                          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-emerald-600">98%</div>
                          <div className="text-xs lg:text-sm text-gray-500">Success Rate</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-700">24/7</div>
                          <div className="text-xs lg:text-sm text-gray-500">Support</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating decorative elements */}
                <div className="absolute -top-3 sm:-top-4 -right-3 sm:-right-4 w-12 h-12 sm:w-16 sm:h-16 bg-emerald-200 rounded-full opacity-50 blur-xl"></div>
                <div className="absolute -bottom-3 sm:-bottom-4 -left-3 sm:-left-4 w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-full opacity-50 blur-xl"></div>
                
                {/* Small floating cards */}
                <div className="absolute -top-6 sm:-top-8 left-3 sm:left-4 bg-white p-2 sm:p-3 rounded-lg shadow-lg transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                  <div className="text-xs font-medium text-emerald-600">✓ Proven Results</div>
                </div>
                
                <div className="absolute -bottom-6 sm:-bottom-8 right-3 sm:right-4 bg-white p-2 sm:p-3 rounded-lg shadow-lg transform rotate-6 hover:rotate-0 transition-transform duration-300">
                  <div className="text-xs font-medium text-gray-600">🚀 Fast Growth</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="animate-bounce">
            <div className="w-8 h-12 border-2 border-gray-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
            </div>
            <p className="text-xs text-gray-500 text-center mt-1 sm:mt-2 font-medium">Scroll to explore</p>
          </div>
        </div>
        
        {/* Bottom wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-12 sm:h-16 lg:h-24" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#fafafa" fillOpacity="0.8" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-[#fafafa] to-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-100 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-100 rounded-full filter blur-3xl opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-20">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
                <span className="text-xs sm:text-sm font-medium">Why Choose Us</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
                Why <span className="text-emerald-600">Strievo</span>?
              </h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
                We combine creativity, strategy, and technology to deliver exceptional results
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="space-y-8">
                <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Target className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3">Results-Driven Approach</h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        We focus on measurable outcomes that directly impact your bottom line. Every strategy is backed by data and optimized for performance.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Users className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3">Full-Service Expertise</h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        From brand strategy to execution, we provide end-to-end digital solutions that work seamlessly together.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3">Agile & Innovative</h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        We stay ahead of digital trends and adapt quickly to market changes, ensuring your brand remains relevant and competitive.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="right">
              <div className="relative">
                {/* Stats cards */}
                <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                  <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-4 sm:p-6 lg:p-8 rounded-2xl text-white">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">98%</div>
                    <div className="text-xs sm:text-sm lg:text-base opacity-90">Success Rate</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 sm:p-6 lg:p-8 rounded-2xl text-white">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">1+</div>
                    <div className="text-xs sm:text-sm lg:text-base opacity-90">Year Experience</div>
                  </div>
                </div>
                
                {/* Main visual card */}
                <div className="bg-white p-6 sm:p-8 lg:p-12 rounded-3xl shadow-xl border border-gray-100">
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                      <Heart className="h-8 w-8 sm:h-10 sm:w-10 text-emerald-600" />
                    </div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Client-Centric Focus</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      Your success is our success. We build long-term partnerships based on trust, transparency, and exceptional results.
                    </p>
                  </div>
                  
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full"></div>
                      <span className="text-xs sm:text-sm text-gray-700">Proven track record of success</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full"></div>
                      <span className="text-xs sm:text-sm text-gray-700">Dedicated team of experts</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full"></div>
                      <span className="text-xs sm:text-sm text-gray-700">Continuous support and guidance</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Section - Modern Apple-Style Bento Box */}
      <section id="services" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        {/* Sophisticated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-transparent via-gray-50 to-transparent"></div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-purple-100 to-pink-100 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24">
              <div className="inline-flex items-center gap-2 bg-black text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-6 sm:mb-8 text-xs sm:text-sm font-medium tracking-wide">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                OUR SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
                Transform Your
                <br />
                <span className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Digital Presence
                </span>
              </h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light px-4">
                Cutting-edge solutions that blend creativity, technology, and strategy to deliver exceptional results for modern businesses
              </p>
            </div>
          </ScrollReveal>
          
          {/* Optimized Services Grid */}
          <OptimizedServicesGrid services={services} itemsPerPage={6} />
          
          {/* Enhanced CTA Section */}
          <ScrollReveal direction="up" delay={600}>
            <div className="text-center mt-16 sm:mt-20 lg:mt-24">
              <div className="inline-flex items-center gap-3 sm:gap-4 bg-gray-100 rounded-full px-6 sm:px-8 py-3 sm:py-4 mb-6 sm:mb-8">
                <span className="text-sm sm:text-base text-gray-600 font-medium">Ready to transform your digital presence?</span>
                <div className="w-px h-4 sm:h-6 bg-gray-300"></div>
                <span className="text-sm sm:text-base text-emerald-600 font-semibold">Let's talk strategy</span>
              </div>
              <a 
                href="https://wa.me/9121905973?text=Hi%20Strievo%20Agency!%20I'm%20interested%20in%20your%20digital%20marketing%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button size="lg" className="bg-black hover:bg-gray-800 text-white text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-6 lg:px-16 lg:py-8 font-semibold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 rounded-full">
                  Start Your Project
                </Button>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="works" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-[#fafafa] to-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-100 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-100 rounded-full filter blur-3xl opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-20">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
                <span className="text-xs sm:text-sm font-medium">Our Portfolio</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
                Our <span className="text-emerald-600">Work</span>
              </h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
                Discover how we've helped businesses transform their digital presence
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {portfolioItems.map((item, index) => (
              <PortfolioCard
                key={index}
                title={item.title}
                category={item.category}
                description={item.description}
                index={index}
                imageUrl={item.imageUrl || undefined}
                projectUrl={item.projectUrl || undefined}
              />
            ))}
          </div>
          
          <ScrollReveal direction="up" delay={800}>
            <div className="text-center mt-12 sm:mt-16 lg:mt-20">
              <Button variant="outline" size="lg" className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 hover:bg-emerald-600 hover:text-white transition-all duration-300 border-2 border-emerald-600 text-emerald-600 shadow-lg hover:shadow-xl">
                View All Projects
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Contact Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-[#fafafa] to-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-100 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-100 rounded-full filter blur-3xl opacity-20"></div>
        
        <ScrollReveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
                <span className="text-xs sm:text-sm font-medium">Get In Touch</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
                Ready to Grow Your <span className="text-emerald-600">Business</span>?
              </h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
                Let's discuss how Strievo Agency can help you achieve your digital marketing and branding goals.
              </p>
            </div>
            
            {/* Bento Box Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
              {/* Main CTA Card - Large */}
              <div className="lg:col-span-2 bg-gradient-to-br from-emerald-600 to-emerald-700 p-6 sm:p-8 lg:p-12 rounded-3xl shadow-xl border border-emerald-500/20">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
                      Start Your Journey Today
                    </h3>
                    <p className="text-emerald-100 text-base sm:text-lg mb-6 sm:mb-8">
                      Connect with us on WhatsApp for a quick consultation and let's explore how we can transform your digital presence.
                    </p>
                  </div>
                  <a 
                    href="https://wa.me/9121905973?text=Hi%20Strievo%20Agency!%20I'm%20interested%20in%20your%20digital%20marketing%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 lg:px-12 lg:py-6 font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 w-full">
                      Schedule a Call on WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
              
              {/* Email Card */}
              <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-3xl shadow-lg border border-gray-100">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <svg className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Email Us</h3>
                <CopyEmail />
              </div>
              
  
              {/* Quick Response Card */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 sm:p-6 lg:p-8 rounded-3xl shadow-lg border border-blue-100">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <svg className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Quick Response</h3>
                <p className="text-gray-600 text-xs sm:text-sm">
                  We typically respond within 24 hours. For urgent matters, please use WhatsApp for faster communication.
                </p>
              </div>
              
              {/* Location Card */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 sm:p-6 lg:p-8 rounded-3xl shadow-lg border border-purple-100">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <svg className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Global Presence</h3>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Serving clients worldwide with digital excellence and innovative solutions.
                </p>
              </div>
              
              {/* Social Media Card */}
              <div className="bg-gradient-to-br from-orange-50 to-red-50 p-4 sm:p-6 lg:p-8 rounded-3xl shadow-lg border border-orange-100">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <svg className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Follow Us</h3>
                <div className="flex gap-3 sm:gap-4 justify-center">
                  <a 
                    href="https://instagram.com/strievoagency" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg text-white hover:opacity-80 transition-all duration-300 transform hover:scale-110"
                    aria-label="Follow us on Instagram"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                    </svg>
                  </a>
                  
                  <a 
                    href="https://facebook.com/strievoagency" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-lg text-white hover:opacity-80 transition-all duration-300 transform hover:scale-110"
                    aria-label="Follow us on Facebook"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  
                  <a 
                    href="https://www.linkedin.com/company/strievo-agency/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-blue-700 rounded-lg text-white hover:opacity-80 transition-all duration-300 transform hover:scale-110"
                    aria-label="Follow us on LinkedIn"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm sm:text-base">© 2025 Strievo Agency. All rights reserved.</p>
        </div>
      </footer>
      </div>
    </>
  );
}