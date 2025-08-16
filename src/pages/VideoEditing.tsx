import React from 'react';
import Navigation from '../components/Navigation';
import { Play, Youtube, Video, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function VideoEditing() {
  const youtubeVideos = [
    {
      title: 'Epic Gaming Montage',
      thumbnail: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '5:42',
      views: '125K',
      description: 'High-energy gaming montage with dynamic transitions'
    },
    {
      title: 'Brand Story Documentary',
      thumbnail: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '12:15',
      views: '89K',
      description: 'Corporate documentary with cinematic storytelling'
    },
    {
      title: 'Product Launch Video',
      thumbnail: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '3:28',
      views: '203K',
      description: 'Dynamic product showcase with motion graphics'
    },
    {
      title: 'Tutorial Series Intro',
      thumbnail: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '0:45',
      views: '67K',
      description: 'Animated intro for educational content series'
    }
  ];

  const reelsVideos = [
    {
      title: 'Quick Design Tips',
      thumbnail: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '0:30',
      views: '45K',
      description: 'Fast-paced design tips with trendy transitions'
    },
    {
      title: 'Behind the Scenes',
      thumbnail: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '0:25',
      views: '78K',
      description: 'Creative process showcase with time-lapse'
    },
    {
      title: 'Client Transformation',
      thumbnail: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '0:40',
      views: '92K',
      description: 'Before and after brand transformation'
    },
    {
      title: 'Design Challenge',
      thumbnail: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '0:35',
      views: '156K',
      description: '60-second logo design challenge'
    },
    {
      title: 'Color Theory Basics',
      thumbnail: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '0:45',
      views: '234K',
      description: 'Quick color theory tips for designers'
    },
    {
      title: 'Typography Trends',
      thumbnail: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '0:50',
      views: '187K',
      description: 'Latest typography trends and techniques'
    }
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navigation />
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full animate-pulse"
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Video Editing
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto animate-fade-in-delay">
              Bringing stories to life through dynamic video content
            </p>
          </div>

          {/* Character Animation */}
          <div className="flex justify-center mb-16">
            <div className="w-32 h-32 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full animate-pulse-slow" />
              <div className="absolute inset-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-full animate-spin-slow" />
              <div className="absolute inset-4 bg-white rounded-full opacity-20 animate-pulse" />
              
              {/* Lightning Effects */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-0.5 h-6 bg-blue-400 animate-lightning"
                  style={{
                    left: `${40 + Math.cos(i * Math.PI / 4) * 30}%`,
                    top: `${40 + Math.sin(i * Math.PI / 4) * 30}%`,
                    animationDelay: `${i * 0.2}s`,
                    transform: `rotate(${i * 45}deg)`
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Videos Section */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
              <Youtube size={24} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400">
              YouTube Videos
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
            {youtubeVideos.map((video, index) => (
              <div
                key={index}
                className="group relative bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-red-400 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                      <Play size={24} className="text-white ml-1" fill="white" />
                    </div>
                  </div>
                  
                  {/* Duration Badge */}
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-red-400 transition-colors duration-300">
                    {video.title}
                  </h3>
                  <p className="text-gray-400 mb-2">{video.description}</p>
                  <div className="text-sm text-gray-500">{video.views} views</div>
                </div>

                {/* Energy Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute top-4 right-4 w-6 h-6 bg-red-400 rounded-full animate-ping" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reels Section */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Video size={24} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Short Form Content & Reels
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {reelsVideos.map((reel, index) => (
              <div
                key={index}
                className="group relative bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-purple-400 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer aspect-[9/16]"
              >
                <div className="relative h-full overflow-hidden">
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center animate-pulse">
                      <Play size={16} className="text-white ml-0.5" fill="white" />
                    </div>
                  </div>
                  
                  {/* Duration Badge */}
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs">
                    {reel.duration}
                  </div>
                </div>
                
                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 to-transparent p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-sm font-semibold mb-1 text-white">
                    {reel.title}
                  </h3>
                  <div className="text-xs text-gray-300">{reel.views} views</div>
                </div>

                {/* Lightning Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute top-2 right-2 w-4 h-4 bg-purple-400 rounded-full animate-ping" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}