
import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { LogoIcon, MenuIcon, XIcon } from './IconComponents';
import { useAppContext } from '../contexts/AppContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logout, settings } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Clothware', path: '/clothware' },
    { name: 'Footware', path: '/footware' },
    { name: 'Discounts', path: '/discounts' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const linkClasses = ({ isActive }: { isActive: boolean }): string =>
    `block md:inline-block px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'bg-primary text-secondary'
        : 'text-gray-700 hover:bg-gray-200 hover:text-primary'
    }`;
  
  const mobileLinkClasses = ({ isActive }: { isActive: boolean }): string => 
    `block px-3 py-2 rounded-md text-base font-medium ${
      isActive
        ? 'bg-primary text-secondary'
        : 'text-gray-700 hover:bg-gray-200 hover:text-primary'
    }`;


  const authButtonClasses = "block md:inline-block px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 text-gray-700 hover:bg-gray-200 hover:text-primary cursor-pointer";

  return (
    <header className="bg-secondary/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
              <LogoIcon />
              {settings.companyName}
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <NavLink key={link.name} to={link.path} className={linkClasses}>
                  {link.name}
                </NavLink>
              ))}
              {isAuthenticated ? (
                <>
                  <NavLink to="/admin" className={linkClasses}>Admin</NavLink>
                  <button onClick={handleLogout} className={authButtonClasses}>Logout</button>
                </>
              ) : (
                <NavLink to="/login" className={linkClasses}>Login</NavLink>
              )}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-gray-200 inline-flex items-center justify-center p-2 rounded-md text-primary hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={mobileLinkClasses}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
            <div className="border-t border-gray-300 my-2"></div>
            {isAuthenticated ? (
               <>
                 <NavLink to="/admin" className={mobileLinkClasses} onClick={() => setIsMenuOpen(false)}>Admin</NavLink>
                 <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className={`${mobileLinkClasses} w-full text-left`}>Logout</button>
               </>
             ) : (
               <NavLink to="/login" className={mobileLinkClasses} onClick={() => setIsMenuOpen(false)}>Login</NavLink>
             )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
