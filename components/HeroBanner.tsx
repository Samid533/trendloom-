
import React from 'react';
import { Link } from 'react-router-dom';

const HeroBanner: React.FC = () => {
  return (
    <div className="relative bg-gray-900 rounded-lg overflow-hidden">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://picsum.photos/1600/600?grayscale"
          alt="Hero banner background"
        />
        <div className="absolute inset-0 bg-gray-900 opacity-60"></div>
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">New Season Arrivals</h1>
        <p className="mt-6 text-xl text-gray-300">
          Check out the latest trends and styles for this season. Fresh looks, bold designs.
        </p>
        <div className="mt-8 flex justify-center gap-4">
            <Link
            to="/discounts"
            className="inline-block bg-accent text-white font-bold py-3 px-8 rounded-md hover:bg-accent-hover transition-colors"
            >
            Shop Discounts
            </Link>
            <Link
            to="/clothware"
            className="inline-block bg-secondary text-primary font-bold py-3 px-8 rounded-md hover:bg-gray-300 transition-colors"
            >
            Explore Collections
            </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
