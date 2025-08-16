import React, { useState, useEffect } from 'react';
import { Menu, X, Home, Briefcase, User, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavigationProps {
  activeSection?: string;
  scrollToSection?: (sectionId: string) => void;
}

export default function Navigation({ activeSection, scrollToSection }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const handleNavClick = (section: string) => {
    if (isHomePage && scrollToSection) {
      scrollToSection(section);
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-md z-40 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold">
            <span className="text-orange-400">Creative</span>
            <span className="text-blue-400">Designer</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {isHomePage ? (
              <>
                {['hero', 'about', 'portfolio', 'skills', 'contact'].map((section) => (
                  <button
                    key={section}
                    onClick={() => handleNavClick(section)}
                    className={`capitalize hover:text-orange-400 transition-colors duration-300 flex items-center gap-2 ${
                      activeSection === section ? 'text-orange-400' : 'text-gray-300'
                    }`}
                  >
                    {section === 'hero' && <Home size={18} />}
                    {section === 'about' && <User size={18} />}
                    {section === 'portfolio' && <Briefcase size={18} />}
                    {section === 'contact' && <Mail size={18} />}
                    {section === 'hero' ? 'Home' : section}
                  </button>
                ))}
              </>
            ) : (
              <Link
                to="/"
                className="text-gray-300 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"
              >
                <Home size={18} />
                Back to Home
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700">
          {isHomePage ? (
            <>
              {['hero', 'about', 'portfolio', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => handleNavClick(section)}
                  className="block w-full text-left px-4 py-3 hover:bg-gray-700 capitalize"
                >
                  {section === 'hero' ? 'Home' : section}
                </button>
              ))}
            </>
          ) : (
            <Link
              to="/"
              className="block w-full text-left px-4 py-3 hover:bg-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Back to Home
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}