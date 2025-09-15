import React from 'react';
import DownloadIcon from './icons/DownloadIcon';

interface ImageCardProps {
  image: {
    src: string;
    title: string;
  };
}

const ImageCard: React.FC<ImageCardProps> = ({ image }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.src;
    // Sanitize title for filename
    const fileName = `${image.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="group relative aspect-square overflow-hidden rounded-lg bg-brand-surface shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-brand-primary/20">
      <img src={image.src} alt={image.title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 p-4 w-full">
          <h3 className="font-semibold text-white drop-shadow-md">{image.title}</h3>
          <button
            onClick={handleDownload}
            className="mt-2 inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-xs font-bold rounded-md shadow-md opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/30"
          >
            <DownloadIcon />
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;