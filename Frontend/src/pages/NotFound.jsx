// src/pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const NotFound = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center px-4 ${isDarkMode ? 'bg-green-950 text-white' : 'bg-green-100 text-black'}`}>
      <div className="max-w-md w-full flex flex-col items-center text-center gap-6">
        <img
          src="/catNF.gif"
          alt="Not Found"
          className="w-56 h-56 object-cover rounded-full shadow-xl border-4 border-green-400"
        />

        <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
        <p className="text-base opacity-80">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="mt-4 inline-block px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;