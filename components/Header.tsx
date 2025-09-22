
import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const activeLinkClass = 'text-savanna-gold border-b-2 border-savanna-gold';
  const inactiveLinkClass = 'hover:text-savanna-gold transition-colors';

  return (
    <header className="bg-forest-green shadow-md text-white">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-savanna-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h4l1.38-2.76a1 1 0 011.73-.01L12 10h4l1.89-3.78a1 1 0 011.73.01L21 10M3 14h4l1.38 2.76a1 1 0 001.73.01L12 14h4l1.89 3.78a1 1 0 001.73-.01L21 14" />
            </svg>
          <h1 className="text-2xl font-bold tracking-wider">AI Animal Identifier</h1>
        </div>
        <nav className="space-x-6 text-lg">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? activeLinkClass : inactiveLinkClass)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? activeLinkClass : inactiveLinkClass)}
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
