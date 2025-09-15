import React from 'react';
import { GeneratedImage } from '../types';
import ImageCard from './ImageCard';

interface ResultsGridProps {
  images: GeneratedImage[];
  onReset: () => void;
}

const ResultsGrid: React.FC<ResultsGridProps> = ({ images, onReset }) => {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-2 text-brand-text">Your AI-Styled Portraits</h2>
        <p className="text-md text-brand-text-secondary">Here are the 11 unique styles generated from your photo.</p>
        <button
          onClick={onReset}
          className="mt-6 px-6 py-2 text-sm font-semibold text-white bg-gradient-to-r from-brand-primary to-brand-secondary rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:shadow-brand-primary/40 hover:scale-105"
        >
          Start Over with a New Photo
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.sort((a, b) => a.id - b.id).map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>
    </div>
  );
};

export default ResultsGrid;