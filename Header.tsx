import React from 'react';
import { Code2 } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code2 size={28} />
          <h1 className="text-xl md:text-2xl font-bold">Web Development Basics</h1>
        </div>
        <nav>
          <ul className="flex space-x-6">
            <li><a href="#html" className="hover:text-blue-200 transition-colors">HTML</a></li>
            <li><a href="#css" className="hover:text-blue-200 transition-colors">CSS</a></li>
            <li><a href="#javascript" className="hover:text-blue-200 transition-colors">JavaScript</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;