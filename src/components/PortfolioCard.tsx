import React from 'react';
import { ExternalLink } from 'lucide-react';

interface PortfolioCardProps {
  title: string;
  category: string;
  image: string;
  description: string;
  onClick?: () => void;
  isClickable?: boolean;
}

export default function PortfolioCard({ 
  title, 
  category, 
  image, 
  description, 
  onClick, 
  isClickable = false 
}: PortfolioCardProps) {
  return (
    <div
      className={`group relative bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-orange-400 transition-all duration-300 hover:transform hover:scale-105 ${
        isClickable ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="p-6">
        <div className="text-sm text-orange-400 mb-2">{category}</div>
        <h3 className="text-xl font-semibold mb-2 group-hover:text-orange-400 transition-colors duration-300 flex items-center gap-2">
          {title}
          {isClickable && <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />}
        </h3>
        <p className="text-gray-400">{description}</p>
      </div>

      {/* Lightning Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute top-4 right-4 w-8 h-8 bg-yellow-400 rounded-full animate-ping" />
      </div>
    </div>
  );
}