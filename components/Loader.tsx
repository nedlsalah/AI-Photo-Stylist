
import React from 'react';

interface LoaderProps {
  progress: number;
  total: number;
}

const Loader: React.FC<LoaderProps> = ({ progress, total }) => {
  const percentage = total > 0 ? Math.round((progress / total) * 100) : 0;

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 w-full">
      <div className="relative w-32 h-32 mb-6">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            className="text-brand-surface"
            strokeWidth="10"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
          />
          <circle
            className="text-brand-primary"
            strokeWidth="10"
            strokeDasharray="283"
            strokeDashoffset={283 - (283 * percentage) / 100}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
            />
        </svg>
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-brand-text">
          {percentage}%
        </span>
      </div>
      <h2 className="text-2xl font-bold text-brand-text mb-2 animate-pulse">Generating your styles...</h2>
      <p className="text-brand-text-secondary">
        This may take a moment. Please don't close this window.
      </p>
      <p className="text-brand-text-secondary mt-1">
        Completed: {progress} / {total}
      </p>
    </div>
  );
};

export default Loader;
