'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Add scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroSection = document.getElementById('home');
      
      if (heroSection) {
        const heroHeight = heroSection.offsetHeight;
        // Show navbar when user scrolls past 20% of hero section
        const shouldShow = scrollPosition > heroHeight * 0.2;
        setIsVisible(shouldShow);
        setIsScrolled(scrollPosition > 10);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Why Strievo', href: '#about' },
    { name: 'Works', href: '#works' },
    { name: 'Services', href: '#services' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
      isVisible 
        ? 'translate-y-0 opacity-100' 
        : '-translate-y-full opacity-0'
    } ${
      isScrolled 
        ? 'bg-[#fafafa]/98 backdrop-blur-md shadow-lg border-b border-gray-100' 
        : 'bg-[#fafafa]/95 backdrop-blur-sm border-b border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src="/strievologo.png"
              alt="Strievo Agency"
              className="h-8 lg:h-10 w-auto transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-base lg:text-lg text-gray-700 hover:text-emerald-600 transition-all duration-300 font-medium relative group py-1"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a 
              href="https://wa.me/9121905973?text=Hi%20Strievo%20Agency!%20I'm%20interested%20in%20your%20digital%20marketing%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button 
                size="default"
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-base px-6 py-2 lg:px-8 lg:py-3 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Let's Chat
              </Button>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-emerald-600 transition-all duration-300 p-1.5 rounded-lg hover:bg-emerald-50"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
        isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-[#fafafa] border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-2 text-base text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-300 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="px-4 py-2">
              <a 
                href="https://wa.me/9121905973?text=Hi%20Strievo%20Agency!%20I'm%20interested%20in%20your%20digital%20marketing%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full"
              >
                <Button 
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-base w-full py-3 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Let's Chat
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}