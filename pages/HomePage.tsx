
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import type { Product } from '../types';
import { dataService } from '../services/mockData';
import { getStyleSuggestion } from '../services/geminiService';
import { SparklesIcon, LoadingSpinner } from '../components/IconComponents';
import { useAppContext } from '../contexts/AppContext';

const HomePage: React.FC = () => {
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [hotDeals, setHotDeals] = useState<Product[]>([]);
  const [stylePrompt, setStylePrompt] = useState('');
  const [styleSuggestion, setStyleSuggestion] = useState('');
  const [isLoadingSuggestion, setIsLoadingSuggestion] = useState(false);
  const { settings } = useAppContext();

  useEffect(() => {
    const fetchProducts = async () => {
      const arrivals = await dataService.getNewArrivals();
      const deals = await dataService.getDiscountedProducts();
      setNewArrivals(arrivals.slice(0, 4));
      setHotDeals(deals.slice(0, 4));
    };
    fetchProducts();
  }, []);

  const handleStyleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stylePrompt.trim()) return;
    setIsLoadingSuggestion(true);
    setStyleSuggestion('');
    try {
        const suggestion = await getStyleSuggestion(stylePrompt, settings.companyName);
        setStyleSuggestion(suggestion);
    } catch (error) {
        setStyleSuggestion("Sorry, I couldn't come up with a suggestion right now.");
    } finally {
        setIsLoadingSuggestion(false);
    }
  };
  
  const AIStyleAdvisor: React.FC = () => (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 my-12">
      <div className="text-center">
        <SparklesIcon className="mx-auto h-10 w-10 text-accent" />
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">AI Style Advisor</h2>
        <p className="mt-3 max-w-2xl mx-auto text-md text-gray-600">
          Describe an occasion, and I'll suggest the perfect outfit from our collections!
        </p>
      </div>
      <form onSubmit={handleStyleSubmit} className="mt-8 max-w-xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={stylePrompt}
            onChange={(e) => setStylePrompt(e.target.value)}
            placeholder="e.g., a casual beach party"
            className="flex-grow w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-accent focus:border-accent transition"
            disabled={isLoadingSuggestion}
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center bg-accent text-white font-bold py-3 px-6 rounded-md hover:bg-accent-hover transition-colors disabled:bg-gray-400"
            disabled={isLoadingSuggestion}
          >
            {isLoadingSuggestion ? <LoadingSpinner /> : 'Get Suggestion'}
          </button>
        </div>
      </form>
      {styleSuggestion && (
        <div className="mt-6 bg-secondary p-4 rounded-md max-w-xl mx-auto text-center">
          <p className="text-gray-800">{styleSuggestion}</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-16">
      <HeroBanner />

      <section>
        <h2 className="text-3xl font-bold text-center text-primary mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link to="/clothware" className="relative group block rounded-lg overflow-hidden">
                <img src="https://picsum.photos/id/1011/800/600" alt="Clothware" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-4xl font-bold text-white">Clothware</h3>
                </div>
            </Link>
            <Link to="/footware" className="relative group block rounded-lg overflow-hidden">
                <img src="https://picsum.photos/id/1074/800/600" alt="Footware" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-4xl font-bold text-white">Footware</h3>
                </div>
            </Link>
        </div>
      </section>

      <AIStyleAdvisor />
      
      {newArrivals.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold text-center text-primary mb-8">Latest Collection</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {hotDeals.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold text-center text-primary mb-8">Hot Deals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {hotDeals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default HomePage;
