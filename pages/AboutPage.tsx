
import React from 'react';
import { useAppContext } from '../contexts/AppContext';

const AboutPage: React.FC = () => {
  const { settings } = useAppContext();

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-primary mb-6">About {settings.companyName}</h1>
      
      <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
        <p>
          Welcome to {settings.companyName}, where fashion meets passion. Born from a desire to bring curated, high-quality fashion to everyone, {settings.companyName} is more than just a store—it's a destination for style enthusiasts. We believe that what you wear is a way to express who you are, and we're here to provide the threads that help you weave your personal story.
        </p>

        <div>
          <h2 className="text-2xl font-bold text-primary mb-2">Our Story</h2>
          <p>
            Founded in 2023, {settings.companyName} started as a small boutique with a big dream: to make contemporary style accessible and enjoyable. Our founders, a team of fashion lovers and industry veterans, noticed a gap in the market for a store that offered both trendy pieces and timeless classics, all under one roof and with a focus on quality and customer experience. From those humble beginnings, we've grown into a beloved online catalog, but our core values remain the same.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-primary mb-2">Our Vision</h2>
          <p>
            Our vision is to be the most trusted and inspiring fashion catalog, where customers can discover new trends, find their perfect fit, and feel confident in their style choices. We aim to build a community around fashion, celebrating individuality and creativity.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-primary mb-2">Our Mission</h2>
          <p>
            Our mission is simple: to provide an exceptional selection of clothware and footware that combines style, quality, and value. We are committed to meticulously selecting each item in our collection, ensuring it meets our high standards. We strive to create a seamless and inspiring browsing experience for every visitor.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
