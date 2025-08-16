import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Zap, Star, Code, Palette, Camera, Monitor } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      const sections = ['hero', 'about', 'portfolio', 'skills', 'contact'];
      const scrollY = window.scrollY;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const portfolioItems = [
    {
      title: 'Warrior Gaming Branding',
      category: 'Brand Identity',
      image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Complete brand identity for a gaming company'
    },
    {
      title: 'Dynamic Web Design',
      category: 'Web Design',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Modern web interface with animated elements'
    },
    {
      title: 'Energy Flow Logo',
      category: 'Logo Design',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Energy-themed logo with glowing effects'
    },
    {
      title: 'Digital Universe Campaign',
      category: 'Digital Marketing',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Social media campaign design'
    },
    {
      title: 'Futuristic UI Design',
      category: 'UI/UX Design',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Futuristic user interface design'
    },
    {
      title: 'Event Poster Design',
      category: 'Print Design',
      image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Event poster with dynamic typography'
    }
  ];

  return (
    <div className="bg-gray-900 text-white overflow-x-hidden">
      {/* Cursor Effect */}
      <div 
        className="fixed w-6 h-6 bg-orange-400 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-150 ease-out"
        style={{
          left: mousePos.x - 12,
          top: mousePos.y - 12,
          transform: 'scale(0.8)'
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-md z-40 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold">
              <span className="text-orange-400">Creative</span>
              <span className="text-blue-400">Designer</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['hero', 'about', 'portfolio', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize hover:text-orange-400 transition-colors duration-300 ${
                    activeSection === section ? 'text-orange-400' : 'text-gray-300'
                  }`}
                >
                  {section === 'hero' ? 'Home' : section}
                </button>
              ))}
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
            {['hero', 'about', 'portfolio', 'skills', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="block w-full text-left px-4 py-3 hover:bg-gray-700 capitalize"
              >
                {section === 'hero' ? 'Home' : section}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-gray-900" />
          <div className="absolute inset-0">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              />
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 animate-fade-in">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                  Creative
                </span>
                <br />
                <span className="text-blue-400">Designer</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-300 mb-8 animate-fade-in-delay">
                Bringing your vision to life through innovative design
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full font-semibold hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105"
                >
                  View My Work
                  <Zap className="inline ml-2 group-hover:animate-bounce" size={20} />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 border-2 border-blue-400 text-blue-400 rounded-full font-semibold hover:bg-blue-400 hover:text-white transition-all duration-300"
                >
                  Contact Me
                </button>
              </div>
            </div>

            {/* Character Animation */}
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                {/* Character Silhouette */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-full animate-pulse-slow" />
                <div className="absolute inset-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full animate-spin-slow" />
                <div className="absolute inset-8 bg-white rounded-full opacity-20 animate-pulse" />
                
                {/* Energy Effects */}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-ping"
                    style={{
                      left: `${30 + Math.cos(i * Math.PI / 4) * 40}%`,
                      top: `${30 + Math.sin(i * Math.PI / 4) * 40}%`,
                      animationDelay: `${i * 0.2}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-gray-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                About Me
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-yellow-400 mx-auto mb-8" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-700">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  I've dedicated my career to mastering the art of design and visual storytelling. 
                  With over 5 years of experience in graphic design, I bring passion and expertise to every project.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  My design philosophy combines dynamic energy with professional aesthetics, 
                  creating visual experiences that are both impactful and refined.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '150+', label: 'Projects Completed' },
                { number: '50+', label: 'Happy Clients' },
                { number: '5+', label: 'Years Experience' },
                { number: '24/7', label: 'Creative Energy' }
              ].map((stat, index) => (
                <div key={index} className="text-center bg-gray-900/50 p-6 rounded-xl border border-gray-700 hover:border-orange-400 transition-colors duration-300">
                  <div className="text-3xl font-bold text-orange-400 mb-2">{stat.number}</div>
                  <div className="text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                My Work
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8" />
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Explore my portfolio of dynamic designs that make an impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <div
                key={index}
                className="group relative bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-orange-400 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="p-6">
                  <div className="text-sm text-orange-400 mb-2">{item.category}</div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-orange-400 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>

                {/* Lightning Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute top-4 right-4 w-8 h-8 bg-yellow-400 rounded-full animate-ping" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-800 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-400 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Skills & Expertise
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-yellow-400 mx-auto mb-8" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Palette, skill: 'Graphic Design', level: 95 },
              { icon: Code, skill: 'Web Design', level: 90 },
              { icon: Camera, skill: 'Photography', level: 85 },
              { icon: Monitor, skill: 'UI/UX Design', level: 88 }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  <item.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-orange-400 transition-colors duration-300">
                  {item.skill}
                </h3>
                
                {/* Skill Level Bar */}
                <div className="w-full bg-gray-700 rounded-full h-3 mb-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full animate-pulse-slow"
                    style={{
                      width: `${item.level}%`,
                      animation: `fillBar 2s ease-in-out ${index * 0.2}s forwards`
                    }}
                  />
                </div>
                <div className="text-orange-400 font-semibold">{item.level}%</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                Let's Connect
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8" />
            <p className="text-xl text-gray-400">
              Ready to elevate your brand? Let's create something extraordinary together!
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="group">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-4 bg-gray-900 border border-gray-600 rounded-xl focus:border-orange-400 focus:outline-none transition-colors duration-300 group-hover:border-gray-500"
                  />
                </div>
                <div className="group">
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-4 bg-gray-900 border border-gray-600 rounded-xl focus:border-orange-400 focus:outline-none transition-colors duration-300 group-hover:border-gray-500"
                  />
                </div>
              </div>
              
              <div className="group">
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full p-4 bg-gray-900 border border-gray-600 rounded-xl focus:border-orange-400 focus:outline-none transition-colors duration-300 group-hover:border-gray-500"
                />
              </div>
              
              <div className="group">
                <textarea
                  rows={6}
                  placeholder="Your Message"
                  className="w-full p-4 bg-gray-900 border border-gray-600 rounded-xl focus:border-orange-400 focus:outline-none transition-colors duration-300 group-hover:border-gray-500 resize-none"
                />
              </div>
              
              <div className="text-center">
                <button
                  type="submit"
                  className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full font-semibold hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105"
                >
                  Send Message
                  <Star className="inline ml-2 group-hover:animate-spin" size={20} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <p>&copy; 2025 Creative Designer. All rights reserved. Powered by creative energy ⚡</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;