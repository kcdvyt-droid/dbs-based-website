import React from 'react';
import Navigation from '../components/Navigation';
import PortfolioCard from '../components/PortfolioCard';
import { Palette, Smartphone, Award, Monitor, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GraphicDesign() {
  const graphicDesignProjects = {
    'Social Media Posts': [
      {
        title: 'Instagram Campaign Series',
        category: 'Social Media',
        image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Dynamic social media campaign with consistent branding'
      },
      {
        title: 'Facebook Ad Creative',
        category: 'Social Media',
        image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'High-converting ad creative with bold typography'
      },
      {
        title: 'Twitter Header Design',
        category: 'Social Media',
        image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Professional Twitter header with animated elements'
      }
    ],
    'Logo Design': [
      {
        title: 'Tech Startup Logo',
        category: 'Branding',
        image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Modern logo design for technology company'
      },
      {
        title: 'Restaurant Brand Identity',
        category: 'Branding',
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Complete brand identity with logo variations'
      },
      {
        title: 'Gaming Community Logo',
        category: 'Branding',
        image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Dynamic logo for gaming community'
      }
    ],
    'Movie Poster Design': [
      {
        title: 'Action Movie Poster',
        category: 'Print Design',
        image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Cinematic poster with dramatic lighting effects'
      },
      {
        title: 'Sci-Fi Film Poster',
        category: 'Print Design',
        image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Futuristic poster design with energy effects'
      },
      {
        title: 'Indie Film Poster',
        category: 'Print Design',
        image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Artistic poster with creative typography'
      }
    ],
    'UI Design': [
      {
        title: 'Mobile App Interface',
        category: 'UI/UX',
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Clean mobile app interface with smooth animations'
      },
      {
        title: 'Dashboard Design',
        category: 'UI/UX',
        image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Professional dashboard with data visualization'
      },
      {
        title: 'E-commerce Website',
        category: 'UI/UX',
        image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Modern e-commerce interface design'
      }
    ]
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navigation />
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="pt-24 pb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-gray-400 hover:text-orange-400 transition-colors duration-300 mb-6"
            >
              <ArrowLeft size={20} />
              Back to Home
            </Link>
            
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                Graphic Design
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto animate-fade-in-delay">
              Visual storytelling through innovative design solutions
            </p>
          </div>

          {/* Character Animation */}
          <div className="flex justify-center mb-16">
            <div className="w-32 h-32 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-full animate-pulse-slow" />
              <div className="absolute inset-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full animate-spin-slow" />
              <div className="absolute inset-4 bg-white rounded-full opacity-20 animate-pulse" />
              
              {/* Ki Energy Effects */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-ping"
                  style={{
                    left: `${30 + Math.cos(i * Math.PI / 3) * 35}%`,
                    top: `${30 + Math.sin(i * Math.PI / 3) * 35}%`,
                    animationDelay: `${i * 0.3}s`
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Categories */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {Object.entries(graphicDesignProjects).map(([category, projects], categoryIndex) => (
            <div key={category} className="mb-16">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center">
                  {category === 'Social Media Posts' && <Smartphone size={24} className="text-white" />}
                  {category === 'Logo Design' && <Award size={24} className="text-white" />}
                  {category === 'Movie Poster Design' && <Palette size={24} className="text-white" />}
                  {category === 'UI Design' && <Monitor size={24} className="text-white" />}
                </div>
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  {category}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                  <PortfolioCard
                    key={index}
                    title={project.title}
                    category={project.category}
                    image={project.image}
                    description={project.description}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}