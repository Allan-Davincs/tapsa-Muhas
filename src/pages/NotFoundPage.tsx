import React from 'react';
import { Link } from 'react-router-dom';
import { Home, BookOpen, Newspaper, Phone, AlertCircle } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-surface items-center justify-center px-6 py-24 text-center">
      <div className="w-20 h-20 rounded-full bg-mint flex items-center justify-center text-primary mb-6 border border-outline shadow-sm">
        <AlertCircle className="w-10 h-10" />
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-dark-green font-display mb-3">
        404 - Page Not Found
      </h1>
      <p className="text-base text-body-grey font-body max-w-md mb-8">
        Oops! The page you are looking for does not exist or has been moved. Explore our main portal sections below.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full">
        <Link
          to="/"
          className="p-4 bg-mint/50 border border-outline rounded-xl flex items-center gap-3 text-sm font-bold text-dark-green hover:bg-mint transition-colors shadow-xs"
        >
          <Home className="w-5 h-5 text-primary" />
          <span>Home Portal</span>
        </Link>
        <Link
          to="/publication/library"
          className="p-4 bg-mint/50 border border-outline rounded-xl flex items-center gap-3 text-sm font-bold text-dark-green hover:bg-mint transition-colors shadow-xs"
        >
          <BookOpen className="w-5 h-5 text-primary" />
          <span>Library & Notes</span>
        </Link>
        <Link
          to="/news"
          className="p-4 bg-mint/50 border border-outline rounded-xl flex items-center gap-3 text-sm font-bold text-dark-green hover:bg-mint transition-colors shadow-xs"
        >
          <Newspaper className="w-5 h-5 text-primary" />
          <span>News & Events</span>
        </Link>
        <Link
          to="/contact"
          className="p-4 bg-mint/50 border border-outline rounded-xl flex items-center gap-3 text-sm font-bold text-dark-green hover:bg-mint transition-colors shadow-xs"
        >
          <Phone className="w-5 h-5 text-primary" />
          <span>Contact Us</span>
        </Link>
      </div>
    </div>
  );
};
