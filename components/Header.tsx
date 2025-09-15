import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-surface/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          <h1 className="text-3xl font-bold tracking-wider bg-gradient-to-r from-brand-primary to-brand-secondary text-transparent bg-clip-text">
            AI Photo Stylist
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;