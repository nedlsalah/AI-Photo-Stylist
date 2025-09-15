import React from 'react';
import InstagramIcon from './icons/InstagramIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-surface/30 py-4 mt-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center space-x-2 text-sm text-brand-text-secondary">
          <span>Created by</span>
          <a
            href="https://www.instagram.com/nedlsalah/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 group text-brand-text-secondary hover:text-white transition-colors duration-300"
          >
            <InstagramIcon className="w-5 h-5 group-hover:stroke-brand-primary transition-colors duration-300" />
            <span className="font-semibold group-hover:text-brand-primary transition-colors duration-300">
              nedlsalah
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;