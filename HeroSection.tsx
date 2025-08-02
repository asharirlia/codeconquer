import React from 'react';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const scrollToContent = () => {
    document.getElementById('html')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
          Learn Web Development Fundamentals
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Discover the building blocks of the web: HTML for structure, CSS for style, and 
          JavaScript for interactivity.
        </p>
        <button 
          onClick={scrollToContent}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full 
          transition-all transform hover:scale-105 shadow-md flex items-center mx-auto"
        >
          Get Started
          <ChevronDown className="ml-2" size={18} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;