import React, { useState, useEffect } from 'react';
import { PenTool, Search, Menu, X } from 'lucide-react';

export default function Header({ onGetStarted, onSignIn }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { label: 'Write', href: '#write' },
    { label: 'Discover', href: '#discover' },
    { label: 'Stories', href: '#stories' },
    { label: 'About', href: '#about' }
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
          isScrolled 
            ? 'border-b border-gray-200/50 shadow-sm' 
            : 'border-b border-white/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-md">
                <PenTool className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-200">
                Notoria
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item, index) => (
                <a 
                  key={index}
                  href={item.href} 
                  className="text-gray-600 hover:text-zinc-950 transition-all duration-200 font-medium py-2"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-3 sm:space-x-6">
              {/* Search Button */}
              <button className="hidden sm:flex items-center justify-center w-9 h-9 bg-white text-gray-600 hover:text-zinc-950 hover:bg-gray-100 rounded-lg transition-all duration-200 focus:outline-none">
                <Search className="w-4 h-4" />
              </button>

              {/* Sign In Button */}
              <button 
                onClick={onSignIn}
                className="hidden sm:flex items-center bg-white px-4 py-1.5 text-zinc-950 hover:text-zinc-950 hover:bg-gray-100 hover:border-gray-300 rounded-lg font-medium transition-all duration-200 focus:outline-none"
              >
                Sign In
              </button>

              {/* Get Started Button */}
              <button 
                onClick={onGetStarted}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-4 py-1.5 rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-1"
              >
                Get Started
              </button>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden flex items-center justify-center w-9 h-9 bg-white text-gray-600 hover:text-zinc-950 hover:bg-gray-100 rounded-lg transition-all duration-200 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div 
            className="fixed inset-0 bg-black/20"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          
          <div className="fixed top-16 left-0 right-0 bg-white border-b border-gray-200 shadow-xl">
            <nav className="max-w-7xl mx-auto px-4 py-6 space-y-4">
              {navigationItems.map((item, index) => (
                <a 
                  key={index}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-gray-600 hover:text-zinc-950 font-medium py-3 px-4 rounded-lg hover:bg-gray-100 transition-all duration-200"
                >
                  {item.label}
                </a>
              ))}
              
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <button className="flex items-center w-full bg-white text-gray-600 hover:text-zinc-950 font-medium py-3 px-4 rounded-lg hover:bg-gray-100 transition-all duration-200">
                  <Search className="w-4 h-4 mr-3" />
                  Search
                </button>
                
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onSignIn();
                  }}
                  className="block w-full text-left bg-white text-zinc-950 hover:text-zinc-950 font-medium py-3 px-4 rounded-lg hover:bg-gray-100 hover:border hover:border-gray-300 transition-all duration-200"
                >
                  Sign In
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Spacer to prevent content from hiding behind fixed header */}
      <div className="h-16"></div>
    </>
  );
}