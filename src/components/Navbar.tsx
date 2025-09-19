import React, { useState } from 'react';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <i className="bi bi-car-front text-white text-xl"></i>
              </div>
              <span className="text-xl sm:text-2xl font-bold text-primary-900">DriveConnect UK</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-secondary-600 hover:text-primary-500 transition-colors">Features</a>
            <a href="#instructors" className="text-secondary-600 hover:text-primary-500 transition-colors">Find Instructors</a>
            <a href="#pricing" className="text-secondary-600 hover:text-primary-500 transition-colors">Pricing</a>
            <a href="#contact" className="text-secondary-600 hover:text-primary-500 transition-colors">Contact</a>
            <Button variant="outline" size="sm">Sign In</Button>
            <Button size="sm">Get Started</Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-secondary-600 hover:text-primary-500 focus:outline-none"
            >
              <i className={`bi ${isMenuOpen ? 'bi-x' : 'bi-list'} text-2xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#features" className="block px-3 py-2 text-secondary-600 hover:text-primary-500">Features</a>
              <a href="#instructors" className="block px-3 py-2 text-secondary-600 hover:text-primary-500">Find Instructors</a>
              <a href="#pricing" className="block px-3 py-2 text-secondary-600 hover:text-primary-500">Pricing</a>
              <a href="#contact" className="block px-3 py-2 text-secondary-600 hover:text-primary-500">Contact</a>
              <div className="flex flex-col space-y-2 px-3 pt-2">
                <Button variant="outline" size="sm">Sign In</Button>
                <Button size="sm">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
