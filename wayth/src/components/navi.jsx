import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

function Navi() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-gray-900 px-6 py-3 shadow-md sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Brand Name */}
        <div className="flex items-center space-x-3">
          <img
            src="https://dynamic.brandcrowd.com/asset/logo/04bcdbbf-13a0-439d-84c5-4968d9403440/logo-search-grid-2x?logoTemplateVersion=1&v=638279271903170000&text=wth"
            className="rounded-full w-12 h-12 object-cover border-2 border-emerald-500 dark:border-emerald-400 shadow-sm"
            alt="Way To Health Logo"
          />
          <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
            Way To Health
          </span>
        </div>

        {/* Toggle button (mobile) */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-gray-700 dark:text-gray-300 sm:hidden focus:outline-none p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {isOpen ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
        </button>

        {/* Nav links with routing */}
        <div 
          className={`${isOpen ? 'flex' : 'hidden'} sm:flex flex-col sm:flex-row items-center gap-2 absolute sm:static top-full left-0 w-full sm:w-auto bg-white dark:bg-gray-900 sm:bg-transparent dark:sm:bg-transparent px-6 py-3 sm:p-0 shadow-lg sm:shadow-none border-t sm:border-0 border-gray-100 dark:border-gray-800`}
        >
          <Link
            to="/"
            className="w-full sm:w-auto px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors relative group"
          >
            Home
            <span className="absolute bottom-0 left-0 h-0.5 bg-emerald-500 w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
          
          <Link
            to="/diet"
            className="w-full sm:w-auto px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors relative group"
          >
            Diet Plans
            <span className="absolute bottom-0 left-0 h-0.5 bg-emerald-500 w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
          
          <Link
            to="/workout"
            className="w-full sm:w-auto px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors relative group"
          >
            Workouts
            <span className="absolute bottom-0 left-0 h-0.5 bg-emerald-500 w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
          
          <Link
            to="/calorie"
            className="w-full sm:w-auto px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors relative group"
          >
            Calorie Tracker
            <span className="absolute bottom-0 left-0 h-0.5 bg-emerald-500 w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
          
          <Link
            to="/analysis"
            className="w-full sm:w-auto px-4 py-2 bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-medium rounded-md transition-colors flex items-center justify-center gap-1.5 ml-2"
          >
            <span>AI Assistant</span>
            <span className="text-lg">🧞</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navi;