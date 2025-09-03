
import React from 'react';
import { Link } from 'react-router-dom';
import { LogoIcon } from './IconComponents';
import { useAppContext } from '../contexts/AppContext';

const Footer: React.FC = () => {
  const { settings } = useAppContext();
  return (
    <footer className="bg-primary text-secondary">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-secondary font-bold text-2xl">
              <LogoIcon className="h-8 w-8 text-accent" />
              {settings.companyName}
            </Link>
            <p className="text-gray-400 text-base">
              Your destination for the latest in fashion. Discover curated collections of clothware and footware.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Shop</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link to="/clothware" className="text-base text-gray-400 hover:text-white">Clothware</Link></li>
                  <li><Link to="/footware" className="text-base text-gray-400 hover:text-white">Footware</Link></li>
                  <li><Link to="/discounts" className="text-base text-gray-400 hover:text-white">Discounts</Link></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link to="/about" className="text-base text-gray-400 hover:text-white">About</Link></li>
                  <li><Link to="/contact" className="text-base text-gray-400 hover:text-white">Contact</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-400 xl:text-center">&copy; {new Date().getFullYear()} {settings.companyName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
